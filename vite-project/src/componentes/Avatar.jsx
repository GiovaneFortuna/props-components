function Avatar({url, width, heigth}){
  return(
      <img 
      src={url} 
      width={75} 
      height={75}
      />
  );
}

export default Avatar;