const toggle=document.getElementById('darkModeToggle');
toggle.addEventListener('click',()=>{document.body.classList.toggle('dark');});
const darkStyle=document.createElement('style');
darkStyle.innerHTML=`
body.dark{background:#121212;color:#f5f5f5;}
body.dark header{background:#111;}
body.dark .nav-links li a{color:#f5f5f5;}
body.dark footer{background:#111;}
body.dark .btn{background:#f39c12;}
`;
document.head.appendChild(darkStyle);
