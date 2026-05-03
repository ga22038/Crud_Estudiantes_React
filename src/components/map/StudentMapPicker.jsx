import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button, Card, Col, Form, Input, Row, Typography } from "antd";
import { AimOutlined } from "@ant-design/icons";
import L from "leaflet";
import { requestCurrentCoordinates } from "../../services/geolocationService.js";
import { reverseGeocodeCoordinates } from "../../services/geocodingService.js";

const { Text } = Typography;

function createMarkerIcon() {
  return L.divIcon({
    className: "student-location-marker",
    html: "<span></span>",
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}

export function StudentMapPicker({ values, onChange }) {
  const mapNodeRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [status, setStatus] = useState("Haz clic en el mapa o usa el GPS.");
  const coordinates = useMemo(() => {
    const latitude = Number(values.latitud);
    const longitude = Number(values.longitud);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      return null;
    }

    return { lat: latitude, lng: longitude };
  }, [values.latitud, values.longitud]);

  const resolveMapSelection = useCallback(
    async (latitude, longitude) => {
      onChange("latitud", latitude.toFixed(6));
      onChange("longitud", longitude.toFixed(6));
      setStatus("Consultando nombre del lugar...");

      try {
        const locationLabel = await reverseGeocodeCoordinates(latitude, longitude);
        onChange("ubicacionTexto", locationLabel);
        setStatus("Ubicacion capturada correctamente.");
      } catch (error) {
        console.error("Error al geocodificar.", error);
        setStatus("No se pudo obtener el nombre. Puedes escribirlo manualmente.");
      }
    },
    [onChange]
  );

  useEffect(() => {
    if (!mapNodeRef.current || mapRef.current) {
      return;
    }

    mapRef.current = L.map(mapNodeRef.current).setView([13.7942, -88.8965], 7);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "OpenStreetMap contributors",
    }).addTo(mapRef.current);

    mapRef.current.on("click", async (event) => {
      await resolveMapSelection(event.latlng.lat, event.latlng.lng);
    });
  }, [resolveMapSelection]);

  useEffect(() => {
    if (!mapRef.current) {
      return;
    }

    window.requestAnimationFrame(() => {
      mapRef.current?.invalidateSize();
    });

    if (!coordinates) {
      markerRef.current?.remove();
      markerRef.current = null;
      mapRef.current.setView([13.7942, -88.8965], 7);
      return;
    }

    if (!markerRef.current) {
      markerRef.current = L.marker([coordinates.lat, coordinates.lng], {
        draggable: true,
        icon: createMarkerIcon(),
      }).addTo(mapRef.current);

      markerRef.current.on("dragend", async (event) => {
        const position = event.target.getLatLng();
        await resolveMapSelection(position.lat, position.lng);
      });
    } else {
      markerRef.current.setLatLng([coordinates.lat, coordinates.lng]);
    }

    mapRef.current.setView([coordinates.lat, coordinates.lng], 13);
  }, [coordinates, resolveMapSelection]);

  async function handleUseGps() {
    setStatus("Solicitando permisos de geolocalizacion...");

    try {
      const currentCoordinates = await requestCurrentCoordinates();
      await resolveMapSelection(currentCoordinates.latitude, currentCoordinates.longitude);
    } catch (error) {
      console.error("Error al obtener GPS.", error);
      setStatus(error.message);
    }
  }

  return (
    <Card
      size="small"
      title="Ubicacion en el mapa"
      extra={
        <Button icon={<AimOutlined />} onClick={handleUseGps}>
          Usar GPS
        </Button>
      }
      className="map-picker-card"
    >
      <div className="map-frame" ref={mapNodeRef} />

      <Form layout="vertical" className="map-fields">
        <Row gutter={16}>
          <Col xs={24}>
            <Form.Item label="Descripcion del lugar">
              <Input.TextArea
                rows={2}
                value={values.ubicacionTexto}
                onChange={(event) => onChange("ubicacionTexto", event.target.value)}
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item label="Latitud">
              <Input value={values.latitud} onChange={(event) => onChange("latitud", event.target.value)} />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item label="Longitud">
              <Input value={values.longitud} onChange={(event) => onChange("longitud", event.target.value)} />
            </Form.Item>
          </Col>
        </Row>
      </Form>

      <Text type="secondary">{status}</Text>
    </Card>
  );
}
