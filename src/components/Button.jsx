

const Button = (props) => {
  let myName="sade"

  const shoutMe=(namee)=>{
    alert(`i was clicked ${namee}`)
  }
  return (
   <button className={`btn ${props.color}` }onClick={props.func}> {props.title}</button>
  )
}



export default Button