<?php
declare(strict_types=1);

// Punto de entrada: GET incidents/list
require __DIR__ . '/../../app/controllers/IncidenciaController.php';

(new IncidenciaController())->listar();
