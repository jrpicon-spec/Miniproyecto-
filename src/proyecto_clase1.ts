interface IEstudiante {
    id: number;
    nombre: string;
    edad: number;
    carrera: string;
    activo: boolean;
    promedio: number;
}

interface IResultado<T> {
    ok: boolean;
    mensaje: string;
    data?: T;
}

class Estudiante implements IEstudiante {
    id: number;
    nombre: string;
    edad: number;
    carrera: string;
    activo: boolean;
    promedio: number;

    constructor(
        id: number,
        nombre: string,
        edad: number,
        carrera: string,
        activo: boolean,
        promedio: number
    ) {
        this.id = id;
        this.nombre = nombre;
        this.edad = edad;
        this.carrera = carrera;
        this.activo = activo;
        this.promedio = promedio;
    }
}

class SistemaEstudiantes {
    private estudiantes: Estudiante[] = [];

    agregar(est: Estudiante): IResultado<Estudiante> {
        const idExistente = this.estudiantes.find(
            (estudiante) => estudiante.id === est.id
        );
        if (idExistente) {
            return {
                ok: false,
                mensaje: `Error: Ya existe un estudiante con ID ${est.id}`,
            };
        }

        if (est.edad < 15 || est.edad > 80) {
            return {
                ok: false,
                mensaje: `Error: Edad inválida (${est.edad}). Debe estar entre 15 y 80 años`,
            };
        }

        if (est.promedio < 0 || est.promedio > 10) {
            return {
                ok: false,
                mensaje: `Error: Promedio inválido (${est.promedio}). Debe estar entre 0 y 10`,
            };
        }

        this.estudiantes.push(est);
        return {
            ok: true,
            mensaje: `Estudiante ${est.nombre} agregado exitosamente`,
            data: est,
        };
    }

    listar(): Estudiante[] {
        return this.estudiantes;
    }

    buscarPorId(id: number): IResultado<Estudiante> {
        const estudianteEncontrado = this.estudiantes.find(
            (estudiante) => estudiante.id === id
        );

        if (estudianteEncontrado) {
            return {
                ok: true,
                mensaje: `Estudiante encontrado`,
                data: estudianteEncontrado,
            };
        }

        return {
            ok: false,
            mensaje: `No se encontró estudiante con ID ${id}`,
        };
    }

    actualizarPromedio(
        id: number,
        nuevoPromedio: number
    ): IResultado<Estudiante> {
        if (nuevoPromedio < 0 || nuevoPromedio > 10) {
            return {
                ok: false,
                mensaje: `Error: Promedio inválido (${nuevoPromedio}). Debe estar entre 0 y 10`,
            };
        }

        const resultado = this.buscarPorId(id);
        if (!resultado.ok || !resultado.data) {
            return resultado;
        }

        resultado.data.promedio = nuevoPromedio;
        return {
            ok: true,
            mensaje: `Promedio actualizado a ${nuevoPromedio} para ${resultado.data.nombre}`,
            data: resultado.data,
        };
    }

    cambiarEstado(id: number, activo: boolean): IResultado<Estudiante> {
        const resultado = this.buscarPorId(id);
        if (!resultado.ok || !resultado.data) {
            return resultado;
        }

        resultado.data.activo = activo;
        const estado = activo ? "activo" : "inactivo";
        return {
            ok: true,
            mensaje: `Estado cambiado a ${estado} para ${resultado.data.nombre}`,
            data: resultado.data,
        };
    }

    listarActivos(): Estudiante[] {
        return this.estudiantes.filter((estudiante) => estudiante.activo);
    }

    promedioGeneral(): number {
        if (this.estudiantes.length === 0) {
            return 0;
        }

        const sumaDePromedios = this.estudiantes.reduce(
            (acumulador, estudiante) => acumulador + estudiante.promedio,
            0
        );

        return sumaDePromedios / this.estudiantes.length;
    }
}

function mostrarMenu(): void {
    console.log("SISTEMA DE GESTIÓN DE ESTUDIANTES");
    console.log("1. Agregar estudiante");
    console.log("2. Listar todos los estudiantes");
    console.log("3. Buscar estudiante por ID");
    console.log("4. Actualizar promedio");
    console.log("5. Cambiar estado (activo/inactivo)");
    console.log("6. Listar estudiantes activos");
    console.log("7. Mostrar promedio general");
    console.log("8. Salir");
}

function ejecutarDemo(sistema: SistemaEstudiantes): void {
    const estudiantesParaAgregar = [
        new Estudiante(1, "Ana García", 20, "Ingeniería de Sistemas", true, 8.5),
        new Estudiante(2, "Carlos Pérez", 22, "Administración de Empresas", true, 7.8),
        new Estudiante(3, "María López", 19, "Diseño Gráfico", true, 9.2)
    ];

    estudiantesParaAgregar.forEach(est => {
        sistema.agregar(est);
    });

    const estudianteDuplicado = new Estudiante(1, "Juan Duplicado", 25, "Derecho", true, 6.5);
    sistema.agregar(estudianteDuplicado);

    sistema.listar().forEach((est) => {
        console.log(`ID: ${est.id}, Nombre: ${est.nombre}, Edad: ${est.edad}, Carrera: ${est.carrera}, Estado: ${est.activo ? "Activo" : "Inactivo"}, Promedio: ${est.promedio.toFixed(2)}`);
    });

    const busqueda = sistema.buscarPorId(2);
    if (busqueda.ok && busqueda.data) {
        console.log(`Estudiante encontrado: ${busqueda.data.nombre}`);
    }

    const busquedaFallida = sistema.buscarPorId(99);
    console.log(busquedaFallida.mensaje);

    sistema.actualizarPromedio(1, 9.0);

    sistema.cambiarEstado(3, false);

    const activos = sistema.listarActivos();
    activos.forEach((est) => {
        console.log(`Activo: ${est.nombre} (ID: ${est.id})`);
    });

    const promedioGral = sistema.promedioGeneral();
    console.log(`Promedio general: ${promedioGral.toFixed(2)}`);
}

const sistema = new SistemaEstudiantes();

mostrarMenu();

ejecutarDemo(sistema);