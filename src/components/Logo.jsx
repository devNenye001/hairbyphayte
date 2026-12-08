import { Link } from 'react-router-dom';
import './Logo.css';

export default function Logo({ size = 'md', onClick }) {
  return (
    <Link to="/" className={`logo logo--${size}`} onClick={onClick} aria-label="HairByPhayte home">
      <img src="/logo1.png" alt="HairByPhayte" className="logo__img" />
    </Link>
  );
}
