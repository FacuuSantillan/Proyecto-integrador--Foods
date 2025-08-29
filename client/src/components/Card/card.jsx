import { Link } from 'react-router-dom';

import './card.css'

export default function Card (props){
// Destructura las propiedades "id", "img" y "name" del objeto "props"
const { id, img, name } = props;

  return (
    <div className="card">
      <Link className='link' to={`/detail/${id}`}>
        <img src={img} alt="Food" className="card-img" />
        <div className="card-content">
          <h3 className="card-title">{name}</h3>
        </div>
      </Link>
    </div>
  );
}