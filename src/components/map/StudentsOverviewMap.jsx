import { useEffect, useRef } from "react";
import { Card, Typography } from "antd";
import L from "leaflet";
import { escapeHtml, getStudentCoordinates } from "../../utils/studentHelpers.js";

const { Text } = Typography;

export function StudentsOverviewMap({ students }) {
  const mapNodeRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    if (!mapNodeRef.current || mapRef.current) {
      return;
    }

    mapRef.current = L.map(mapNodeRef.current).setView([13.7942, -88.8965], 7);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "OpenStreetMap contributors",
    }).addTo(mapRef.current);

    layerRef.current = L.layerGroup().addTo(mapRef.current);
  }, []);

  useEffect(() => {
    if (!mapRef.current || !layerRef.current) {
      return;
    }

    layerRef.current.clearLayers();

    const locatedStudents = students
      .map((student) => ({ student, coordinates: getStudentCoordinates(student) }))
      .filter((item) => item.coordinates);

    locatedStudents.forEach(({ student, coordinates }) => {
      const marker = L.circleMarker([coordinates.lat, coordinates.lng], {
        radius: 8,
        fillColor: "#7f1d1d",
        color: "#ffffff",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.85,
      });

      marker.bindPopup(
        `<strong>${escapeHtml(student.nombres)} ${escapeHtml(student.apellidos)}</strong><br/>${escapeHtml(
          student.carrera
        )}`
      );
      layerRef.current.addLayer(marker);
    });

    if (locatedStudents.length > 1) {
      const bounds = L.featureGroup(
        locatedStudents.map(({ coordinates }) => L.circleMarker([coordinates.lat, coordinates.lng]))
      ).getBounds();
      mapRef.current.fitBounds(bounds, { padding: [30, 30] });
    } else if (locatedStudents.length === 1) {
      mapRef.current.setView([locatedStudents[0].coordinates.lat, locatedStudents[0].coordinates.lng], 13);
    } else {
      mapRef.current.setView([13.7942, -88.8965], 7);
    }
  }, [students]);

  return (
    <Card bordered={false} title="Mapa de ubicaciones" className="section-card map-card">
      <Text type="secondary">Estudiantes con coordenadas segun los filtros activos.</Text>
      <div className="map-frame map-frame-large" ref={mapNodeRef} />
    </Card>
  );
}
