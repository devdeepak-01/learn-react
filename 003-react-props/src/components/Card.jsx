const Card = (props) => {

const{user,age,img}=props

    
  return (
    <>
      <div className="card" >
        <img
          src={img}
          alt="portfolio_img"
        />
        <h1>{user}</h1>
        <h2>{age}</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      </div>
    </>
  );
};

export default Card;
