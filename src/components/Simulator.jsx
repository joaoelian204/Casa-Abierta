import React, { useState, useMemo } from 'react';
import Chart from 'react-apexcharts';
import { motion } from 'framer-motion';

const HISTORICAL_HOMICIDES = [
  2301, 2479, 2187, 2330, 2106, 1706, 1314, 1310, 1050, 959,
  970, 996, 1189, 1371, 2495, 4886, 8248, 7065, 9282, 3485
];

const BASE_FORECAST = [9282, 8740, 8900, 9150, 9400, 9600];

export default function Simulator() {
  const [val, setVal] = useState(0);

  // Calculate modified forecast based on slider input
  const modified = useMemo(() => {
    return BASE_FORECAST.map((h, idx) => {
      if (idx === 0) return h; // 2025 remains fixed
      const reduction = val * 240 * (idx * 0.45);
      return Math.max(900, Math.round(h - reduction));
    });
  }, [val]);

  // Create combined projection series with historical data overlap
  const projectionData = useMemo(() => {
    return [
      ...HISTORICAL_HOMICIDES.slice(0, -2), // Up to 2024 (18 elements)
      9282, // 2025
      ...modified.slice(1) // 2026 to 2030 (5 elements)
    ];
  }, [modified]);

  // Pad historical data with nulls to match exactly the 24 categories
  const paddedHistorical = useMemo(() => {
    return [...HISTORICAL_HOMICIDES, null, null, null, null];
  }, []);

  const series = useMemo(() => {
    return [
      { name: 'Histórico Homicidios', data: paddedHistorical },
      { name: 'Proyección / Simulación', data: projectionData }
    ];
  }, [paddedHistorical, projectionData]);

  const options = useMemo(() => {
    return {
      theme: { mode: 'dark' },
      chart: {
        background: 'transparent',
        foreColor: '#f3ede2',
        fontFamily: 'Inter, sans-serif',
        toolbar: { show: false },
        // Native dropShadow (uses series colors automatically)
        dropShadow: {
          enabled: true,
          enabledOnSeries: [0, 1],
          top: 0,
          left: 0,
          blur: 8,
          opacity: 0.6
        },
        animations: {
          enabled: true,
          easing: 'easeinout',
          speed: 400,
          dynamicAnimation: {
            enabled: true,
            speed: 250
          }
        }
      },
      grid: { borderColor: 'rgba(255,255,255,0.04)' },
      colors: ['#a855f7', '#ff3366'],
      stroke: { width: [3, 3], curve: 'smooth', dashArray: [0, 5] },
      // RESOLVED: Set fill type to 'solid' to make the lines bright and clear, preventing faded gradient opacity lines
      fill: {
        type: 'solid'
      },
      labels: [
        2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016,
        2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026,
        2027, 2028, 2029, 2030
      ],
      yaxis: {
        title: { text: 'Casos de Homicidios' },
        labels: { formatter: val => val ? Math.round(val).toLocaleString() : '' }
      },
      tooltip: {
        theme: 'dark',
        x: { show: true },
        marker: { show: true }
      }
    };
  }, []);

  const totalSaved = Math.round(val * 240 * 2.2);

  // Background gradient shift based on slider value (Teal pacification)
  const opacityVal = Math.min(0.18, val * 0.008);
  const bgStyle = {
    background: val > 0 
      ? `radial-gradient(ellipse 80% 80% at 30% 50%, rgba(0, 245, 204, ${opacityVal}), transparent), var(--bg)`
      : 'var(--bg)',
    transition: 'background 0.3s ease'
  };

  return (
    <section className="panel" id="p5" style={bgStyle}>
      <div className="noise"></div>
      <div className="scan" style={{ top: '30%' }}></div>
      <div className="scan" style={{ top: '70%' }}></div>
      
      <div className="sim-wrap">
        <motion.div 
          className="sim-left"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="tag" style={{ color: 'var(--purple)', borderColor: 'rgba(168, 85, 247, 0.3)' }}>
              Estrategia
            </span>
            <h2 className="ex-title" style={{ color: 'var(--purple)', fontFamily: 'Bebas Neue, cursive', fontSize: 'clamp(2.5rem, 5vw, 5.5rem)', lineHeight: 0.9, marginBottom: '14px' }}>
              SIMULADOR<br /><span style={{ color: 'var(--cream)' }}>DE PREVENCIÓN</span>
            </h2>
            <p className="ex-desc" style={{ fontSize: '0.86rem', lineHeight: 1.7, color: 'rgba(244, 237, 226, 0.65)' }}>
              El control militar maquilla el síntoma. Si no se cierran las brechas laborales, la violencia no descenderá de forma sostenible. Desplaza la perilla y proyecta el impacto de una política de empleo formal juvenil.
            </p>
          </div>

          <div className="sim-control">
            <div className="sim-label">
              <span>Incremento en Empleo Juvenil</span>
              <span style={{ color: 'var(--purple)', fontWeight: 'bold' }}>
                +{val}%
              </span>
            </div>
            <input 
              type="range" 
              className="sim-slider" 
              min="0" 
              max="25" 
              value={val}
              onChange={(e) => setVal(parseInt(e.target.value))}
            />
          </div>

          <div className="ex-insight" style={{ marginTop: '14px', fontSize: '0.9rem', lineHeight: 1.6 }}>
            {val === 0 ? (
              'Eleva la tasa de empleo juvenil formal para modelar la reducción estimada en los homicidios anuales del país.'
            ) : (
              <span>
                <strong>Simulación Activa:</strong> Un incremento de <strong>{val}%</strong> en empleo juvenil evitaría cerca de <strong>{totalSaved.toLocaleString('es')} muertes violentas</strong> acumuladas al 2030, inclinando la curva hacia niveles de paz.
              </span>
            )}
          </div>
        </motion.div>

        <motion.div 
          className="sim-right"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="cwrap" style={{ height: '400px', width: '100%' }}>
            {/* RESOLVED: Removed key={val} to let react-apexcharts update the series dynamically and smoothly, preventing heavy recreation freezes on slider drag */}
            <Chart options={options} series={series} type="line" height={360} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
