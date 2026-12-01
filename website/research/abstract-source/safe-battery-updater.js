/* Exact v10-safe-battery updater from SOLARIS paper-abstracts-v13.js, revision 13.
 * Source blob ad22efa8b90b6bd40580744a7e9c1626ce8f447a.
 * Original geometry and animation semantics retained. */
window.renderSafeBatteryAbstract = (svg,t)=>{
const key="v10-safe-battery",steps=[{"x":0.5,"next":0.85,"mode":1,"candidate":5.0,"upper":3.7234042553191493,"power":3.7234042553191493},{"x":0.85,"next":0.5,"mode":-1,"candidate":3.22,"upper":5.0,"power":3.22},{"x":0.5,"next":0.15000000000000002,"mode":-1,"candidate":5.0,"upper":3.22,"power":3.22},{"x":0.15000000000000002,"next":0.5,"mode":1,"candidate":3.7234042553191493,"upper":5.0,"power":3.7234042553191493}];const $=id=>svg.querySelector('#'+key+'-'+id);
const v=((t%16)+16)%16,k=Math.floor(v/4),f=v/4-k,s=steps[k],z=s.x+(s.next-s.x)*f;
for(let r=0;r<4;r++)for(let c=0;c<3;c++){const e=$('cell-'+r+'-'+c),h=18*z;e.setAttribute('y',124+r*38+3+18-h);e.setAttribute('height',h);e.setAttribute('fill',s.mode>0?'#148F87':'#286F9C')}
$('soc-meter').setAttribute('width',51*z);$('window').setAttribute('x',46+k*31);
const c=s.candidate/5,b=s.upper/5,filtered=s.power/5,P=(u,v,z)=>[350+104*u+18*v,264-10*v-48*z],S=(u,v)=>P(u,v,(u-c)**2),D=(points,closed=false)=>'M'+points.map(p=>p.map(v=>v.toFixed(3)).join(' ')).join(' L')+(closed?' Z':'');
const us=Array.from({length:33},(_,i)=>1.1*i/32),gs=Array.from({length:25},(_,i)=>b*i/24);
$('qp-surface').setAttribute('d',D([...us.map(u=>S(u,0)),...us.slice().reverse().map(u=>S(u,1))],true));
$('qp-face').setAttribute('d',D([...us.map(u=>S(u,0)),...us.slice().reverse().map(u=>P(u,0,(u-c)**2-.075))],true));
$('feasible').setAttribute('d',D([...gs.map(u=>S(u,0)),...gs.slice().reverse().map(u=>S(u,.22))],true));
for(let i=0;i<5;i++)$('qp-grid-'+i).setAttribute('d',D([S(i/4,0),S(i/4,1)]));
$('qp-interval').setAttribute('d',D([P(0,0,-.17),P(b,0,-.17)]));$('bound').setAttribute('d',D([P(b,0,-.17),S(b,0),S(b,1)]));
$('projection').setAttribute('d',D(Array.from({length:19},(_,i)=>S(c+(filtered-c)*i/18,0))));
for(const [id,u] of [['candidate',c],['filtered',filtered]]){const pt=S(u,0);$(id).setAttribute('cx',pt[0]);$(id).setAttribute('cy',pt[1])}
$('soc-dot').setAttribute('cx',45+646*v/16);$('soc-dot').setAttribute('cy',371-(z-.15)/.7*34);
const p=$('dc'),L=p.getTotalLength();for(let i=0;i<4;i++){let u=(t*.45+i/4)%1;if(s.mode<0)u=1-u;const q=p.getPointAtLength(u*L),e=$('dc-dot-'+i);e.setAttribute('cx',q.x);e.setAttribute('cy',q.y)}
{
const rfData=[0.5, 0.72, 0.58, 0.67, 0.42, 0.61, 0.34, 0.8, 0.55, 0.69, 0.27, 0.46, 0.38, 0.62, 0.22, 0.53, 0.43, 0.71, 0.49],rfEvents=[{"depth":0.09000000000000008,"multiplicity":1.0,"start":2,"end":3,"closed_by":4,"observed_at":5,"terminal_half_cycle":false,"weighted_stress":3.948604000130281e-06},{"depth":0.21999999999999997,"multiplicity":0.5,"start":0,"end":1,"closed_by":4,"observed_at":5,"terminal_half_cycle":false,"weighted_stress":1.2117675920539858e-05},{"depth":0.19,"multiplicity":1.0,"start":4,"end":5,"closed_by":6,"observed_at":7,"terminal_half_cycle":false,"weighted_stress":1.7997040621686903e-05},{"depth":0.37999999999999995,"multiplicity":0.5,"start":1,"end":6,"closed_by":7,"observed_at":8,"terminal_half_cycle":false,"weighted_stress":3.675039340317449e-05},{"depth":0.1399999999999999,"multiplicity":1.0,"start":8,"end":9,"closed_by":10,"observed_at":11,"terminal_half_cycle":false,"weighted_stress":9.682136462619948e-06},{"depth":0.46,"multiplicity":0.5,"start":6,"end":7,"closed_by":10,"observed_at":11,"terminal_half_cycle":false,"weighted_stress":5.416262316632078e-05},{"depth":0.08000000000000002,"multiplicity":1.0,"start":11,"end":12,"closed_by":13,"observed_at":14,"terminal_half_cycle":false,"weighted_stress":3.1088800113890355e-06},{"depth":0.35,"multiplicity":1.0,"start":10,"end":13,"closed_by":14,"observed_at":15,"terminal_half_cycle":false,"weighted_stress":6.219986140882588e-05},{"depth":0.10000000000000003,"multiplicity":1.0,"start":15,"end":16,"closed_by":17,"observed_at":18,"terminal_half_cycle":false,"weighted_stress":4.890252536176239e-06},{"depth":0.5800000000000001,"multiplicity":0.5,"start":7,"end":14,"closed_by":18,"observed_at":18,"terminal_half_cycle":true,"weighted_stress":8.670818953364851e-05},{"depth":0.49,"multiplicity":0.5,"start":14,"end":17,"closed_by":18,"observed_at":18,"terminal_half_cycle":true,"weighted_stress":6.157427879861522e-05},{"depth":0.21999999999999997,"multiplicity":0.5,"start":17,"end":18,"closed_by":18,"observed_at":18,"terminal_half_cycle":true,"weighted_stress":1.2117675920539858e-05}],rfPoints=[[42.0, 246.5], [53.333333333333336, 230.44], [64.66666666666667, 240.66], [76.0, 234.09], [87.33333333333334, 252.34], [98.66666666666666, 238.47], [110.0, 258.18], [121.33333333333333, 224.6], [132.66666666666669, 242.85], [144.0, 232.63], [155.33333333333331, 263.29], [166.66666666666669, 249.42000000000002], [178.0, 255.26], [189.33333333333334, 237.74], [200.66666666666666, 266.94], [212.0, 244.31], [223.33333333333334, 251.61], [234.66666666666666, 231.17000000000002], [246.0, 247.23000000000002]],rfPhase=((t%14)+14)%14/14;
const rfW=Math.min(1,rfPhase/.84)*(rfData.length-1),rfI=Math.min(rfData.length-2,Math.floor(rfW)),rfF=rfW-rfI;
const rfCurrent=[rfPoints[rfI][0]+rfF*(rfPoints[rfI+1][0]-rfPoints[rfI][0]),rfPoints[rfI][1]+rfF*(rfPoints[rfI+1][1]-rfPoints[rfI][1])];
const rfPrefix=[...rfPoints.slice(0,rfI+1),rfCurrent];
$('rf-history').setAttribute('d','M'+rfPrefix.map(p=>p.join(' ')).join(' L'));
$('rf-head').setAttribute('cx',rfCurrent[0]);$('rf-head').setAttribute('cy',rfCurrent[1]);
for(let j=0;j<rfData.length;j++)$('rf-extreme-'+j).setAttribute('opacity',j<=rfW?.95:.22);
for(let j=0;j<rfEvents.length;j++){
 const ev=rfEvents[j],ready=rfW>=ev.observed_at-.00001;
 const after=Math.max(0,rfW-ev.observed_at)+(rfW>=rfData.length-1?(rfPhase-.84)*12:0);
 const growth=ready?Math.min(1,.15+after*2.3):0;
 const active=ready&&after<1.2;
 $('rf-pair-'+j).setAttribute('opacity',ready?(active?.95:.42):0);
 $('rf-pair-'+j).setAttribute('stroke-width',active?2.1:1.2);
 const height=86*ev.depth*growth;
 $('rf-depth-'+j).setAttribute('y',298-height);$('rf-depth-'+j).setAttribute('height',height);
 $('rf-depth-'+j).setAttribute('opacity',active?1:.78);
}
}

};
