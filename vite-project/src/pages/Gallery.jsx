import Profile from '../componentes/Profile';

function Gallery(){
return(

<div>

<h1>Bem vindo a Gallery</h1>

<Profile
url = {"https://i.imgur.com/szV5sdG.jpeg"}
width = {75}
height={75}
nome = "Maria"
profissao = "physicist"
discovery = "descoberto 1, 2 e 3"
premios = "nobel"
/>

<Profile
url = {"https://i.imgur.com/YfeOqp2.jpeg"}
width = {75}
height={75}
nome = "Katsuko"
profissao = "physcist"
discovery = "descoberto 1, 2 e 3"
premios = "nobel"
/>



</div>
);


}

export default Gallery;