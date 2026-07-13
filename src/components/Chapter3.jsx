import React, { useMemo } from 'react';
import Chart from 'react-apexcharts';
import { motion, useInView } from 'framer-motion';

export default function Chapter3() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { margin: '-20%' });

  // Data for 2018, 2019, 2020
  const series = [
    { name: 'Empleo Pleno (%)', data: [40.07, 38.31, 29.48] },
    { name: 'Subempleo (%)', data: [18.41, 19.1, 24.32] },
    { name: 'Desempleo & Otros (%)', data: [41.52, 42.59, 46.2] } // 100 - e - s
  ];

  const options = useMemo(() => {
    return {
      theme: { mode: 'dark' },
      chart: {
        background: 'transparent',
        foreColor: '#f3ede2',
        fontFamily: 'Inter, sans-serif',
        stacked: true,
        toolbar: { show: false },
        // RESOLVED: Removed color array to let ApexCharts default to series colors, preventing engine parsing crashes
        dropShadow: {
          enabled: true,
          enabledOnSeries: [0, 1, 2],
          top: 0,
          left: 0,
          blur: 8,
          opacity: 0.55
        }
      },
      grid: { borderColor: 'rgba(255,255,255,0.04)' },
      colors: ['#ffcc00', '#ffaa00', '#ff3366'],
      stroke: { width: 2, curve: 'smooth' },
      fill: {
        type: 'gradient',
        gradient: { opacityFrom: 0.5, opacityTo: 0.1, stops: [0, 95] }
      },
      labels: ['2018', '2019', '2020'],
      xaxis: {
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      yaxis: {
        max: 100,
        title: { text: 'Porcentaje de Población Activa (%)' }
      },
      tooltip: {
        theme: 'dark',
        x: { show: true },
        marker: { show: true }
      }
    };
  }, []);

  return (
    <section 
      className={`panel ${isInView ? 'active-shock' : ''}`} 
      id="p3" 
      ref={ref}
      style={{
        background: isInView 
          ? 'radial-gradient(ellipse 75% 80% at 50% 50%, rgba(255, 51, 102, 0.16), transparent), var(--bg)'
          : 'var(--bg)',
        transition: 'background 0.8s ease'
      }}
    >
      <div className="noise"></div>
      <div className="scan" style={{ top: '38%' }}></div>
      <div className="wm" style={{ color: 'rgba(255, 51, 102, 0.008)', bottom: '-12%', right: '-2%', fontSize: '50vw' }}>20</div>
      
      <div className="psplit">
        <motion.div 
          className="pleft"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="tag" style={{ color: 'var(--red)', borderColor: 'rgba(255, 51, 102, 0.4)' }}>
            Capítulo 3 &middot; 2020
          </span>
          <div className="hl" style={{ background: 'var(--red)', boxShadow: '0 0 8px var(--red)' }}></div>
          <h2 className="ptitle" style={{ color: '#fff' }}>
            EL GRAN<br /><span style={{ color: 'var(--red)', textShadow: '0 0 80px var(--red-glow)' }}>SHOCK</span>
          </h2>
          <p className="pdesc">
            Llegó el 2020. No fue solo un shock sanitario; fue la demolición del mercado laboral formal. El empleo adecuado nacional se desplomó al <strong>29.48%</strong>. La población activa necesitaba comer, por lo que el trabajo formal mutó hacia la vulnerabilidad informal: el subempleo escaló hasta el <strong>24.32%</strong> a nivel nacional.
          </p>
          <div className="srow">
            <div className="scard" style={{ borderColor: 'rgba(255, 204, 0, 0.25)' }}>
              <div className="sn" style={{ color: 'var(--gold)' }}>29.48%</div>
              <div className="sl">Empleo Adecuado (Caída)</div>
            </div>
            <div className="scard" style={{ borderColor: 'rgba(255, 51, 102, 0.25)' }}>
              <div className="sn" style={{ color: 'var(--red)' }}>24.32%</div>
              <div className="sl">Subempleo (Pico)</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="pright"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="cwrap" style={{ maxWidth: '580px', height: '380px' }}>
            {isInView && (
              <Chart options={options} series={series} type="area" height={330} />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
