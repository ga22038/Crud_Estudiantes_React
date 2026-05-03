const GEOLOCATION_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 8000,
  maximumAge: 0,
};

export function requestCurrentCoordinates() {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new Error("Este navegador no soporta geolocalizacion."));
      return;
    }

    if (!window.isSecureContext) {
      reject(new Error("La geolocalizacion requiere HTTPS o localhost."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        reject(new Error(resolveGeolocationMessage(error)));
      },
      GEOLOCATION_OPTIONS
    );
  });
}

function resolveGeolocationMessage(error) {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      return "Permiso de geolocalizacion denegado.";
    case error.POSITION_UNAVAILABLE:
      return "No fue posible obtener la ubicacion actual.";
    case error.TIMEOUT:
      return "La geolocalizacion excedio el tiempo de espera.";
    default:
      return "Ocurrio un error inesperado con la geolocalizacion.";
  }
}
