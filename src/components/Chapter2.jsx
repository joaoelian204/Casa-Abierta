import React, { useMemo } from 'react';
import Chart from 'react-apexcharts';
import { motion, useInView } from 'framer-motion';

export default function Chapter2() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  const series = [
    { name: 'Empleo Adecuado (%)', data: [45.35, 47.84, 45.53, 40.34, 40.31, 40.07, 38.31] },
    { name: 'Homicidios (Casos)', data: [1314, 1310, 1050, 959, 970, 996, 1189] }
  ];

  const options = useMemo(() => {
    return {
      theme: { mode: 'dark' },
      chart: {
        background: 'transparent',
        foreColor: '#f3ede2',
        fontFamily: 'Inter, sans-serif',
        toolbar: { show: false },
        // RESOLVED: Removed color array to let ApexCharts default to series colors, preventing engine parsing crashes
        dropShadow: {
          enabled: true,
          enabledOnSeries: [0, 1],
          top: 0,
          left: 0,
          blur: 8,
          opacity: 0.55
        }
      },
      grid: { borderColor: 'rgba(255,255,255,0.04)' },
      colors: ['#3399ff', '#ff3366'],
      stroke: { width: 3, curve: 'smooth' },
      labels: ['2013', '2014', '2015', '2016', '2017', '2018', '2019'],
      xaxis: {
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      yaxis: [
        { title: { text: 'Empleo (%)', style: { color: '#3399ff' } }, labels: { style: { colors: '#3399ff' } } },
        { opposite: true, title: { text: 'Homicidios', style: { color: '#ff3366' } }, labels: { style: { colors: '#ff3366' } } }
      ],
      tooltip: {
        theme: 'dark',
        x: { show: true },
        marker: { show: true }
      }
    };
  }, []);

  return (
    <section className="panel" id="p2" ref={ref}>
      <div className="noise"></div>
      <div className="wm">19</div>
      
      <div className="psplit">
        <motion.div 
          className="pleft"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="tag" style={{ color: 'var(--blue)', borderColor: 'rgba(51, 153, 255, 0.3)' }}>
            Capítulo 2 &middot; 2017 &ndash; 2019
          </span>
          <div className="hl" style={{ background: 'var(--blue)', boxShadow: '0 0 8px var(--blue)' }}></div>
          <h2 className="ptitle" style={{ color: 'var(--blue)' }}>GRIETAS<br />SILENCIOSAS</h2>
          <p className="pdesc">
            La paz social es frágil. A partir de 2017, la economía formal comenzó a contraerse lentamente. Para diciembre de 2019, antes de cualquier confinamiento, el empleo adecuado ya había caído al <strong>38.84%</strong> (perdiendo más de 10 puntos frente al pico de 2014). El muro de contención se agrietaba, y en respuesta directa, los homicidios treparon a <strong>1,189 casos</strong> en 2019.
          </p>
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
              <Chart options={options} series={series} type="line" height={330} />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
