export async function reverseGeocodeCoordinates(latitude, longitude) {
  const endpoint = new URL("https://api-bdc.net/data/reverse-geocode");
  endpoint.searchParams.set("latitude", String(latitude));
  endpoint.searchParams.set("longitude", String(longitude));
  endpoint.searchParams.set("localityLanguage", "es");

  const response = await fetch(endpoint, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("No fue posible consultar la ubicacion en el servicio externo.");
  }

  const payload = await response.json();
  return buildLocationLabel(payload, latitude, longitude);
}

function buildLocationLabel(payload, latitude, longitude) {
  const locationParts = [
    payload.locality,
    payload.city,
    payload.principalSubdivision,
    payload.countryName,
  ].filter(Boolean);

  if (locationParts.length > 0) {
    return locationParts.join(", ");
  }

  return `Lat ${latitude.toFixed(5)}, Lng ${longitude.toFixed(5)}`;
}
