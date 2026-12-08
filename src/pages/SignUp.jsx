import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import Logo from '../components/Logo';
import './SignUp.css';

const ease = [0.22, 1, 0.36, 1];

export default function SignUp() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <main className="signup-page">
      <motion.div
        className="signup-page__media"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease }}
      >
        <img
          src="/uche-motana.png"
          alt="HairByPhayte luxury wig"
          className="signup-page__img"
        />
      </motion.div>

      <div className="signup-page__panel">
        <motion.div
          className="signup-box"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease }}
        >
          <div className="signup-box__logo">
            <Logo />
          </div>

          <h1 className="signup-box__title display">Sign Up</h1>

          <motion.button
            type="button"
            className="btn btn--primary signup-box__google"
            onClick={() => navigate('/profile')}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="signup-box__google-icon" aria-hidden="true">
              <FcGoogle size={18} />
            </span>
            Continue with Google
          </motion.button>

          <p className="signup-box__or">or</p>

          <form className="signup-box__form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="signup-email" className="form-field__label display">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                required
                className="form-field__input"
                placeholder="example@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="signup-password" className="form-field__label display">
                Password
              </label>
              <div className="form-field__password">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="form-field__input form-field__input--pass"
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="form-field__eye"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff size={17} /> : <FiEye size={17} />}
                </button>
              </div>
            </div>

            <div className="signup-box__actions">
              <motion.button
                type="submit"
                className="btn btn--primary signup-box__submit"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.96 }}
              >
                Submit
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </main>
  );
}
