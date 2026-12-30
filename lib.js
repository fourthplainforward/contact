var D=document,$=function(i){return D.getElementById(i)},enc=encodeURIComponent,W="https://www.fourthplainforward.org";
var fmt=function(p){return String(p||"").replace(/\D/g,"").replace(/^1?(\d{3})(\d{3})(\d{4})$/,"$1-$2-$3")},cut=function(s){return String(s||"").replace(/[\r\n]/g," ").slice(0,90)};
function vcf(o){var x=function(s){return cut(s).replace(/([\\;,])/g,"\\$1")},w=cut(o.n).trim().split(/\s+/),l=w.length>1?w.pop():"",d=String(o.p||"").replace(/\D/g,"").replace(/^1(?=\d{10}$)/,""),r=["BEGIN:VCARD","VERSION:3.0","N:"+x(l)+";"+x(w.join(" "))+";;;","FN:"+x(o.n)];if(o.o)r.push("ORG:"+x(o.o));if(o.t)r.push("TITLE:"+x(o.t));if(d)r.push("TEL;TYPE=CELL:"+(d.length==10?"+1":"")+d);if(o.e)r.push("EMAIL:"+x(o.e));if(o.u)r.push("URL:"+o.u);r.push("END:VCARD","");return r.join("\r\n")}
function dl(a,o){a.href=URL.createObjectURL(new Blob([vcf(o)],{type:"text/vcard"}));a.download=(cut(o.n).replace(/[^\p{L}\d]+/gu,"-")||"contact")+".vcf"}
function hash(){var q=new URLSearchParams(location.hash.slice(1)),o={};q.forEach(function(v,k){o[k]=cut(v)});return o}
var here=location.href.replace(/[^\/]*([?#].*)?$/,"");
