<?php
declare(strict_types=1);

final class IncidenciaRepository
{
    public function __construct(private mysqli $db)
    {
    }

    /** Inserta la incidencia y su primer registro de historial en una sola transacción. */
    public function guardar(int $empleadoId, string $tipo, string $inicio, string $fin, string $motivo): int
    {
        $this->db->begin_transaction();
        try {
            $stmt = $this->db->prepare(
                'INSERT INTO incidencias (empleado_id, tipo, fecha_inicio, fecha_fin, motivo) VALUES (?, ?, ?, ?, ?)'
            );
            $stmt->bind_param('issss', $empleadoId, $tipo, $inicio, $fin, $motivo);
            $stmt->execute();
            $id = (int) $stmt->insert_id;

            $historial = $this->db->prepare(
                "INSERT INTO incidencias_historial (incidencia_id, estado) VALUES (?, 'pendiente')"
            );
            $historial->bind_param('i', $id);
            $historial->execute();

            $this->db->commit();
            return $id;
        } catch (Throwable $e) {
            $this->db->rollback();
            throw $e;
        }
    }

    /** Devuelve todas las incidencias, de la más reciente a la más antigua. */
    public function listar(): array
    {
        $resultado = $this->db->query(
            'SELECT id, empleado_id, tipo, fecha_inicio, fecha_fin, motivo, estado FROM incidencias ORDER BY id DESC'
        );
        return $resultado->fetch_all(MYSQLI_ASSOC);
    }

    /** Actualiza los datos de una incidencia existente. */
    public function actualizar(int $id, int $empleadoId, string $tipo, string $inicio, string $fin, string $motivo): bool
    {
        $stmt = $this->db->prepare(
            'UPDATE incidencias SET empleado_id = ?, tipo = ?, fecha_inicio = ?, fecha_fin = ?, motivo = ? WHERE id = ?'
        );
        $stmt->bind_param('issssi', $empleadoId, $tipo, $inicio, $fin, $motivo, $id);
        $stmt->execute();
        return $this->existe($id);
    }

    /** Elimina la incidencia junto con su historial en una sola transacción. */
    public function eliminar(int $id): bool
    {
        $this->db->begin_transaction();
        try {
            $historial = $this->db->prepare('DELETE FROM incidencias_historial WHERE incidencia_id = ?');
            $historial->bind_param('i', $id);
            $historial->execute();

            $stmt = $this->db->prepare('DELETE FROM incidencias WHERE id = ?');
            $stmt->bind_param('i', $id);
            $stmt->execute();
            $eliminada = $stmt->affected_rows > 0;

            $this->db->commit();
            return $eliminada;
        } catch (Throwable $e) {
            $this->db->rollback();
            throw $e;
        }
    }

    private function existe(int $id): bool
    {
        $stmt = $this->db->prepare('SELECT 1 FROM incidencias WHERE id = ?');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        return $stmt->get_result()->num_rows > 0;
    }
}
