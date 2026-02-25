document.addEventListener('DOMContentLoaded', () => {
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            const mapValues = {};

         
            const parse = (val) => {
                if (typeof val === 'number') return val;
                if (typeof val === 'string') return parseInt(val.replace(/,/g, ''), 10) || 0;
                return 0;
            };

            for (const [iso, stats] of Object.entries(data)) {
            
                if (!stats) continue;

                const total = parse(stats.Total);
                const undoc = parse(stats['Undocumented Migrants']);
                const perm = parse(stats['Permanent Migrants']);
                const temp = parse(stats['Temporary Migrants']);

          
                const documented = perm + temp;

                if (total > 0) {
                    mapValues[iso] = {
                        total: total,
                        documented: documented,
                        undocumented: undoc
                    };
                }
            }

            new svgMap({
                targetElementID: 'svgMap',
                data: {
                    data: {
                        total: {
                            name: 'Total Filipinos',
                            format: '{0}',
                            thousandSeparator: ',',
                            thresholdMax: 500000,
                            thresholdMin: 1500,
                        },
                        documented: {
                            name: 'Documented',
                            format: '{0}',
                            thousandSeparator: ','
                        },
                        undocumented: {
                            name: 'Undocumented',
                            format: '{0}',
                            thousandSeparator: ','
                        }
                    },
                    applyData: 'total',
                    values: mapValues
                },
                colorMin: '#c59b0e',
                colorMax: '#b70a0a',
                colorNoData: '#989898',
                flagType: 'emoji',
                initialZoom: 1.05,
                mouseWheelZoomEnabled: true,
            });
        })
        .catch(err => console.error('Error loading map data:', err));
});
ß