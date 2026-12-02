# Incidencias

Módulo de **Gestión de Incidencias** del ERP desarrollado en la materia de Desarrollo Web
(Ingeniería en Gestión y Desarrollo de Software, UTTN).

El módulo registra, autoriza y conserva los eventos que afectan la jornada laboral de un
empleado (faltas, retardos, permisos, incapacidades) y expone únicamente las incidencias
aprobadas para que el módulo de Prenómina calcule los resultados de cada periodo.

## Tecnologías

- HTML y CSS para la interfaz
- JavaScript vanilla para validaciones y envío asíncrono
- PHP para el procesamiento en el servidor
- MySQL con MySQLi (consultas preparadas) para el almacenamiento

## Estructura

```
Incidencias/
├── public/              Lo que sirve el navegador (cliente)
│   ├── index.html       Formulario de registro y tabla de incidencias
│   ├── css/             Estilos del módulo
│   ├── js/              Validaciones, envío asíncrono y manejo de la tabla
│   └── incidents/       Puntos de entrada HTTP (create, list, update, delete)
├── app/                 Lógica del servidor (PHP)
│   ├── controllers/     Recibe la petición y devuelve la respuesta JSON
│   ├── usecases/        Reglas de negocio y validación dura
│   └── repositories/    Acceso a datos con MySQLi y consultas preparadas
├── config/              Configuración (config.php no se versiona)
└── database/            Script de creación de la base de datos
```

## Funcionalidades

La pantalla principal tiene el formulario de registro y, debajo, la tabla de
incidencias registradas (CRUD completo):

- **Registrar:** el formulario guarda la incidencia con estado `pendiente` y crea su
  primer registro en el historial.
- **Consultar:** la tabla muestra todas las incidencias, de la más reciente a la más antigua.
- **Editar:** el botón *Editar* carga la incidencia en el formulario; se guarda con
  *Actualizar incidencia* o se descarta con *Cancelar edición*.
- **Eliminar:** el botón *Eliminar* pide confirmación y borra la incidencia junto con
  su historial.

Las validaciones se hacen en el navegador y se repiten en el servidor (tipo válido,
fechas correctas, fecha de fin no anterior a la de inicio, motivo de hasta 255 caracteres).

### Puntos de entrada

| Método | Ruta                          | Acción                         |
|--------|-------------------------------|--------------------------------|
| POST   | `public/incidents/create.php` | Registra una incidencia        |
| GET    | `public/incidents/list.php`   | Lista las incidencias          |
| POST   | `public/incidents/update.php` | Actualiza una incidencia (`id`)|
| POST   | `public/incidents/delete.php` | Elimina una incidencia (`id`)  |

Todos responden JSON con `ok` (`true` o `false`). `create`, `update` y `delete` reciben
JSON y devuelven un `mensaje`; `list` devuelve el arreglo `incidencias`.

## Instalación local (XAMPP)

1. Copiar la carpeta del proyecto dentro de `htdocs`.
2. Ejecutar `database/schema.sql` en phpMyAdmin o en la consola de MySQL.
3. Copiar `config/config.example.php` como `config/config.php` y ajustar las credenciales.
4. Abrir `http://localhost/Incidencias/public/` en el navegador.

## Flujo de trabajo

- `main` contiene siempre la versión estable.
- Cada función del backlog se desarrolla en una rama `feature/<nombre>`.
- Los cambios llegan a `main` solo mediante un pull request revisado por otro integrante.

## Equipo

- Daniel Reyna Badillo
- Ernesto Esau Ochoa Castellanos
- Victor Ruiz Garcia
- David Eliud Bartolo Mendez
- Samuel Oviedo Espinoza
- Andrés Armando Azuara Tovar
