import Avatar from '../componentes/Avatar';

function Profile({url, width, height, nome, profissao, discovery, premios }){
  return(
    <div>

    <h1>{nome}</h1>
''
     <Avatar 
    url={url} 
    width={width} 
    height={height}
    />
   
    

    <ul>
    <li>Profissão: {profissao} </li>
    <li>Premios: {premios} </li>
    <li>Discovery: {discovery} </li>
    </ul>
    </div>
    
  );
}

export default  Profile;