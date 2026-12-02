<?php
declare(strict_types=1);

final class ListarIncidencias
{
    public function __construct(private IncidenciaRepository $repositorio)
    {
    }

    /** Devuelve las incidencias registradas para mostrarlas en la tabla. */
    public function ejecutar(): array
    {
        return $this->repositorio->listar();
    }
}
