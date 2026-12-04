import { Link, useLocation, useNavigate } from 'react-router-dom';

// A Link to "/#section" that always scrolls, even when the URL already has that
// hash (React Router would otherwise treat the click as a no-op).
const HashLink = ({ to, onClick, ...rest }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = (e) => {
    onClick?.(e);
    const [path, hash] = to.split('#');
    if (!hash || (path || '/') !== location.pathname || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (location.hash !== `#${hash}`) navigate(to); // the router effect will scroll
    else {
      // Let any layout change from onClick (e.g. the mobile menu closing) settle first.
      setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
    }
  };

  return <Link to={to} onClick={handleClick} {...rest} />;
};

export default HashLink;
