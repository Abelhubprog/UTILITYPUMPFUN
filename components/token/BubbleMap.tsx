
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Holder } from '../../types';

interface BubbleMapProps {
  holders: Holder[];
}

const BubbleMap: React.FC<BubbleMapProps> = ({ holders }) => {
  const ref = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect();
      const svg = d3.select(ref.current).attr('width', width).attr('height', height);

      svg.selectAll("*").remove(); // Clear previous render

      const maxAmount = d3.max(holders, d => d.amount) || 1;
      const radiusScale = d3.scaleSqrt().domain([0, maxAmount]).range([5, Math.min(width, height) / 8]);

      const nodes = holders.map(d => ({ ...d, radius: radiusScale(d.amount) }));

      const simulation = d3.forceSimulation(nodes as d3.SimulationNodeDatum[])
        .force('charge', d3.forceManyBody().strength(5))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .force('collision', d3.forceCollide().radius(d => (d as any).radius + 2));

      const tooltip = d3.select(containerRef.current)
        .append("div")
        .style("opacity", 0)
        .attr("class", "absolute bg-surface border border-border p-2 rounded-md text-xs pointer-events-none");

      const node = svg.append("g")
        .selectAll("circle")
        .data(nodes)
        .join("circle")
        .attr("r", d => d.radius)
        .attr("fill", "#4F46E5")
        .attr("stroke", "#4338CA")
        .attr("stroke-width", 2)
        .on("mouseover", (event, d) => {
            tooltip.style("opacity", 1);
            d3.select(event.currentTarget).attr("fill", "#10B981");
        })
        .on("mousemove", (event, d) => {
            tooltip.html(`Address: ${d.address}<br>Amount: ${d.amount.toFixed(2)}<br>Value: $${d.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`)
                .style("left", (event.pageX - containerRef.current!.offsetLeft + 10) + "px")
                .style("top", (event.pageY - containerRef.current!.offsetTop - 28) + "px");
        })
        .on("mouseout", (event, d) => {
            tooltip.style("opacity", 0);
            d3.select(event.currentTarget).attr("fill", "#4F46E5");
        });

      simulation.on('tick', () => {
        node.attr('cx', d => (d as any).x).attr('cy', d => (d as any).y);
      });
    }
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [holders]);

  return (
    <div>
        <h3 className="text-xl font-bold mb-4">Holder Distribution</h3>
        <p className="text-sm text-text-secondary mb-4">
            This bubble map visualizes the token distribution among holders. Larger bubbles represent larger holdings. Hover over a bubble for details.
        </p>
        <div ref={containerRef} className="relative w-full h-96 bg-background rounded-lg border border-border">
            <svg ref={ref}></svg>
        </div>
    </div>
  );
};

export default BubbleMap;
