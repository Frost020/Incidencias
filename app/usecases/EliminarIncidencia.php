<?php
declare(strict_types=1);

final class EliminarIncidencia
{
    public function __construct(private IncidenciaRepository $repositorio)
    {
    }

    /** Valida el ID y elimina la incidencia con su historial. */
    public function ejecutar(array $datos): int
    {
        $id = filter_var($datos['id'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
        if ($id === false) {
            throw new InvalidArgumentException('La incidencia a eliminar no es válida.');
        }

        if (!$this->repositorio->eliminar($id)) {
            throw new InvalidArgumentException("La incidencia #{$id} no existe.");
        }

        return $id;
    }
}
