import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import './Profile.css';

const ease = [0.22, 1, 0.36, 1];

export default function Profile() {
  const [editingInfo, setEditingInfo] = useState(false);
  const [editingPass, setEditingPass] = useState(false);

  const [info, setInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [infoSaved, setInfoSaved] = useState(false);

  const [passwords, setPasswords] = useState({
    next: '',
    confirm: '',
  });
  const [showPass, setShowPass] = useState({
    next: false,
    confirm: false,
  });
  const [passStatus, setPassStatus] = useState('');

  const handleInfoSubmit = (e) => {
    e.preventDefault();
    setInfoSaved(true);
    setEditingInfo(false);
    setTimeout(() => setInfoSaved(false), 2500);
  };

  const handlePassSubmit = (e) => {
    e.preventDefault();
    if (!passwords.next || passwords.next !== passwords.confirm) {
      setPassStatus('Passwords do not match.');
      return;
    }
    setPassStatus('Password updated!');
    setPasswords({ next: '', confirm: '' });
    setEditingPass(false);
    setTimeout(() => setPassStatus(''), 2500);
  };

  return (
    <main className="profile-page container">
      <motion.h1
        className="profile-page__title display"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        Profile
      </motion.h1>

      <div className="profile-grid">
        {/* Left: Personal Information */}
        <motion.form
          className="profile-col"
          onSubmit={handleInfoSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.55, ease }}
        >
          <div className="profile-col__head">
            <h2 className="profile-col__title display">Personal Information</h2>
            <button
              type="button"
              className="profile-col__edit"
              onClick={() => setEditingInfo((v) => !v)}
            >
              Edit
            </button>
          </div>

          <div className="form-field">
            <label htmlFor="profile-name" className="form-field__label display">
              Name
            </label>
            <input
              id="profile-name"
              type="text"
              className="form-field__input"
              placeholder="e.g Rosemary"
              disabled={!editingInfo}
              value={info.name}
              onChange={(e) => setInfo({ ...info, name: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label htmlFor="profile-email" className="form-field__label display">
              Email
            </label>
            <input
              id="profile-email"
              type="email"
              className="form-field__input"
              placeholder="example@gmail.com"
              disabled={!editingInfo}
              value={info.email}
              onChange={(e) => setInfo({ ...info, email: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label htmlFor="profile-phone" className="form-field__label display">
              Phone Number
            </label>
            <input
              id="profile-phone"
              type="tel"
              className="form-field__input"
              placeholder="00000000000"
              disabled={!editingInfo}
              value={info.phone}
              onChange={(e) => setInfo({ ...info, phone: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label htmlFor="profile-address" className="form-field__label display">
              Address
            </label>
            <input
              id="profile-address"
              type="text"
              className="form-field__input"
              placeholder="Kafin Tella 4000B, Niger State"
              disabled={!editingInfo}
              value={info.address}
              onChange={(e) => setInfo({ ...info, address: e.target.value })}
            />
          </div>

          <div className="profile-col__actions">
            <motion.button
              type="submit"
              className="btn btn--primary profile-save"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
            >
              {infoSaved ? 'Saved!' : 'Save'}
            </motion.button>
          </div>
        </motion.form>

        {/* Right: Change Password */}
        <motion.form
          className="profile-col"
          onSubmit={handlePassSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.55, ease }}
        >
          <div className="profile-col__head">
            <h2 className="profile-col__title display">Change Password</h2>
            <button
              type="button"
              className="profile-col__edit"
              onClick={() => setEditingPass((v) => !v)}
            >
              Edit
            </button>
          </div>

          <div className="form-field">
            <label htmlFor="profile-new-pass" className="form-field__label display">
              New Password
            </label>
            <div className="form-field__password">
              <input
                id="profile-new-pass"
                type={showPass.next ? 'text' : 'password'}
                className="form-field__input form-field__input--pass"
                disabled={!editingPass}
                value={passwords.next}
                onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
              />
              <button
                type="button"
                className="form-field__eye"
                onClick={() => setShowPass((p) => ({ ...p, next: !p.next }))}
                aria-label={showPass.next ? 'Hide new password' : 'Show new password'}
              >
                {showPass.next ? <FiEyeOff size={17} /> : <FiEye size={17} />}
              </button>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="profile-confirm-pass" className="form-field__label display">
              Confirm Password
            </label>
            <div className="form-field__password">
              <input
                id="profile-confirm-pass"
                type={showPass.confirm ? 'text' : 'password'}
                className="form-field__input form-field__input--pass"
                disabled={!editingPass}
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
              />
              <button
                type="button"
                className="form-field__eye"
                onClick={() => setShowPass((p) => ({ ...p, confirm: !p.confirm }))}
                aria-label={showPass.confirm ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showPass.confirm ? <FiEyeOff size={17} /> : <FiEye size={17} />}
              </button>
            </div>
          </div>

          {passStatus && (
            <p className="profile-status" role="status">
              {passStatus}
            </p>
          )}

          <div className="profile-col__actions">
            <motion.button
              type="submit"
              className="btn btn--primary profile-save"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
            >
              Save
            </motion.button>
          </div>
        </motion.form>
      </div>
    </main>
  );
}
