<?php
declare(strict_types=1);

// Punto de entrada: POST incidents/delete
require __DIR__ . '/../../app/controllers/IncidenciaController.php';

(new IncidenciaController())->eliminar();
