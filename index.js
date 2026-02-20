import{a as l,i as u}from"./assets/vendor-D5zsRDSW.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function s(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function i(e){if(e.ep)return;e.ep=!0;const t=s(e);fetch(e.href,t)}})();const d="7560b183",f="https://www.omdbapi.com/";function m(o){return l(f,{params:{apikey:d,s:o}}).then(s=>s.data.Search)}const p=document.querySelector(".filmGallery"),c=document.querySelector(".loader");function h(o){const r=o.map(({Poster:s,Title:i,Year:e})=>`
    <li class = "film-li">
    <div class = "poster">
    <img src = "${s}" alt = "${i}"/>
    </div>
    <div class = "text">
    <h2 class = "title">${i}</h2>
    <p class = "year">Year: ${e}</p>
    </div>
    </li>
    `).join("");p.insertAdjacentHTML("beforeend",r)}function a(){c.classList.add("hidden")}function y(){c.classList.remove("hidden")}const g=document.querySelector(".form");g.addEventListener("submit",L);a();function L(o){o.preventDefault();const r=o.target.elements.filmName.value;r.trim().length!==0&&(y(),m(r).then(s=>{h(s)}).catch(()=>{u.error({message:"Не можливо знайти данний фільм"})}).finally(()=>{a()}))}
//# sourceMappingURL=index.js.map
