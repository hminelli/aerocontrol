# AeroControl — registro maestro inicial
Referencia recuperable: baseline-v2.36 (no certificada como estable).
## Reglas que deben conservarse
- Rodaje: detenerse antes del cruce, con margen por tamaño y frenado; rechazar restricciones tardías o sin espacio; no retroceder ni bloquear el giro de otro avión. Reportar al alcanzar el punto físico.
- Pista: distinguir rodaje recto rápido y viraje de salida; no autorizar operaciones incompatibles; reportar pista libre una sola vez.
- Radio: Torre 118.500, Superficie 121.800; audio exclusivamente de frecuencia sintonizada; cancelar audio anterior al cambiar; mantener registro y avisos de otra frecuencia; colaciones prioritarias, sin solapamiento ni duplicados.
- STT: alfabeto ICAO y tolerancia fonética sin asignar matrículas ambiguas; órdenes compuestas, espera, reanudación, transferencia, toque y motor, extensión de circuito, velocidad y aproximación frustrada.
- Pilotos: identidad y género constantes, voz natural, respaldo del navegador, español en misión 10.
- UI: ESPACIO PTT, T/G, P, 0/1/2/4; strips, mapas, paneles, ATIS, modos claro/oscuro.
- Misión 10: cuatro aeronaves, dos salidas, llegada y tres toques y motor seguidos de aterrizaje completo.
## Antes de publicar
Ejecutar node tests/regression.cjs. Revisar además en navegador con micrófono: cruces desde ambos sentidos, órdenes compuestas e independientes, cambios de frecuencia durante síntesis y reproducción, colaciones, transferencias, pista libre, circuito y misión completa. Registrar resultado y commit. No considerar una versión estable solo por pasar sintaxis.
## Cobertura inicial
Pruebas geométricas sintéticas y comprobaciones estructurales de radio; faltan pruebas de mapa real, audio, integración y navegador. Ampliar al corregir cada incidente.
