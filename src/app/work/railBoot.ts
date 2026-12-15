/* Runs before paint (inlined by the case-study pages) so a saved "closed" rail never flashes open.
   Keep the key in sync with rail.tsx. */
export const RAIL_BOOT = `try{if(localStorage.getItem("case-rail")==="closed"){var h=document.documentElement;h.setAttribute("data-rail-instant","");h.setAttribute("data-rail","closed");requestAnimationFrame(function(){requestAnimationFrame(function(){h.removeAttribute("data-rail-instant")})})}}catch(e){}`;
