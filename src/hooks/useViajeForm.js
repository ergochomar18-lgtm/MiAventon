import { useState } from 'react';

const ESTADO_INICIAL = {
  conductor: '',
  vehiculo: '',
  origen: '',
  destino: '',
  fecha: '',
  hora: '',
  cuposDisponibles: '2',
  aporteSugerido: '5000',
  notas: ''
};

export function useViajeForm(onSubmitValido) {
  const [valores, setValores] = useState(ESTADO_INICIAL);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [confirmacion, setConfirmacion] = useState('');
  const [hayCambiosSinGuardar, setHayCambiosSinGuardar] = useState(false);

  const validar = (datos) => {
    const nuevosErrores = {};
    const hoy = new Date().toISOString().split('T')[0];

    if (!datos.conductor.trim() || datos.conductor.trim().length < 3) {
      nuevosErrores.conductor = 'Ingresa el nombre del conductor (mínimo 3 caracteres).';
    }
    if (!datos.vehiculo.trim()) {
      nuevosErrores.vehiculo = 'Indica el tipo de vehículo y placa para identificarlo en la vereda.';
    }
    if (!datos.origen.trim()) {
      nuevosErrores.origen = 'Ingresa la vereda o punto de salida.';
    }
    if (!datos.destino.trim()) {
      nuevosErrores.destino = 'Ingresa el destino del recorrido.';
    } else if (
      datos.origen.trim().toLowerCase() === datos.destino.trim().toLowerCase()
    ) {
      // Regla de negocio propia de MI AVENTÓN (C-11)
      nuevosErrores.destino = 'El destino debe ser diferente al punto de origen.';
    }
    if (!datos.fecha) {
      nuevosErrores.fecha = 'Selecciona la fecha de salida.';
    } else if (datos.fecha < hoy) {
      nuevosErrores.fecha = 'La fecha no puede ser anterior al día de hoy.';
    }
    if (!datos.hora) {
      nuevosErrores.hora = 'Selecciona la hora estimada de salida.';
    }

    const cupos = Number(datos.cuposDisponibles);
    if (!Number.isInteger(cupos) || cupos < 1 || cupos > 8) {
      nuevosErrores.cuposDisponibles = 'Ingresa un número entero de cupos entre 1 y 8.';
    }

    const aporte = Number(datos.aporteSugerido);
    if (Number.isNaN(aporte) || aporte < 0) {
      nuevosErrores.aporteSugerido = 'El aporte debe ser un valor numérico igual o mayor a 0.';
    }

    return nuevosErrores;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValores((prev) => ({ ...prev, [name]: value }));
    setHayCambiosSinGuardar(true);
    setConfirmacion('');
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (enviando) return; // Evita doble envío (C-08)

    const erroresDetectados = validar(valores);
    if (Object.keys(erroresDetectados).length > 0) {
      setErrores(erroresDetectados);
      return; // Conserva valores escritos (C-10)
    }

    setEnviando(true);
    try {
      await onSubmitValido({
        ...valores,
        cuposDisponibles: Number(valores.cuposDisponibles),
        aporteSugerido: Number(valores.aporteSugerido)
      });
      setValores(ESTADO_INICIAL);
      setErrores({});
      setHayCambiosSinGuardar(false);
      setConfirmacion('¡Aventón publicado correctamente! Ya está visible en el listado de rutas.');
    } finally {
      setEnviando(false);
    }
  };

  const reiniciarFormulario = () => {
    setValores(ESTADO_INICIAL);
    setErrores({});
    setConfirmacion('');
    setHayCambiosSinGuardar(false);
  };

  return {
    valores,
    errores,
    enviando,
    confirmacion,
    hayCambiosSinGuardar,
    handleChange,
    handleSubmit,
    reiniciarFormulario
  };
}