// Account page

import { useState } from "react";
import "./Account.css";

// Positions
const POSITIONS = ["QB", "RB", "WR", "TE", "OL", "DL", "LB", "CB", "SAF", "K", "P", "LS", "ATH"];

// Grade
const GRADES = [
  "High School Senior",
  "College Freshman",
  "College Sophomore",
  "College Junior",
  "College Senior",
  "Graduate Transfer",
];

// Saves name
const STORAGE_KEY = "accountProfile";

// Empty profile
const EMPTY_PROFILE = {
  name: "",
  position: "",
  grade: "",
  hometown: "",
  previousSchools: "",
  photo: "",
};

// Load the saved profile
function loadProfile() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return EMPTY_PROFILE;
}

export default function AccountPage() {
  // profile = the last saved version, draft = the version being edited
  const [profile, setProfile] = useState(loadProfile);
  const [draft, setDraft] = useState(profile);

  // Start in edit mode if the profile has no name yet
  const [editing, setEditing] = useState(profile.name === "");

  // Short message shown near the buttons
  const [message, setMessage] = useState("");

  // While editing, show the draft. Otherwise, show the saved profile.
  const shown = editing ? draft : profile;

  // Change one field of the draft
  function updateField(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  // Handles photos
  function handlePhoto(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Turn the image file into text
    const reader = new FileReader();
    reader.onload = () => updateField("photo", reader.result);
    reader.readAsDataURL(file);
  }

  function handleSave() {
    if (draft.name.trim() === "") {
      setMessage("Name is required.");
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      setMessage("Couldn't save. The photo might be too large. Try a smaller one.");
      return;
    }

    setProfile(draft);
    setEditing(false);
    setMessage("");
  }

  return (
    <div className="account-page">
      <div className="account-content">

        {/* Header */}
        <div className="header">
          <div className="photo-area">
            {shown.photo ? (
              <img className="photo" src={shown.photo} alt="Profile" />
            ) : (
              <div className="photo">?</div>
            )}

            {editing && (
              <label className="photo-link">
                {shown.photo ? "Change photo" : "Add photo"}
                <input type="file" accept="image/*" hidden onChange={handlePhoto} />
              </label>
            )}

            {editing && shown.photo && (
              <button className="photo-link" onClick={() => updateField("photo", "")}>
                Remove photo
              </button>
            )}
          </div>

          <div className="header-text">
            <p className="header-label">MY ACCOUNT</p>
            <h1>{shown.name || "Your name"}</h1>
            <p>{[shown.position, shown.grade, shown.hometown].filter(Boolean).join(" · ")}</p>
          </div>

          {!editing && (
            <button className="button button-gold" onClick={() => setEditing(true)}>
              Edit profile
            </button>
          )}
        </div>

        {/* Information box */}
        <div className="info-box">
          <h2>Information</h2>

          <div className="info-grid">
            <div className="field">
              <label>Name</label>
              {editing ? (
                <input
                  value={draft.name}
                  placeholder="First Last"
                  onChange={(e) => updateField("name", e.target.value)}
                />
              ) : (
                <p>{profile.name || "—"}</p>
              )}
            </div>

            <div className="field">
              <label>Position</label>
              {editing ? (
                <select value={draft.position} onChange={(e) => updateField("position", e.target.value)}>
                  <option value="">Select...</option>
                  {POSITIONS.map((position) => (
                    <option key={position}>{position}</option>
                  ))}
                </select>
              ) : (
                <p>{profile.position || "—"}</p>
              )}
            </div>

            <div className="field">
              <label>Grade</label>
              {editing ? (
                <select value={draft.grade} onChange={(e) => updateField("grade", e.target.value)}>
                  <option value="">Select...</option>
                  {GRADES.map((grade) => (
                    <option key={grade}>{grade}</option>
                  ))}
                </select>
              ) : (
                <p>{profile.grade || "—"}</p>
              )}
            </div>

            <div className="field">
              <label>Hometown</label>
              {editing ? (
                <input
                  value={draft.hometown}
                  placeholder="City, State"
                  onChange={(e) => updateField("hometown", e.target.value)}
                />
              ) : (
                <p>{profile.hometown || "—"}</p>
              )}
            </div>

            <div className="field full-width">
              <label>Previous School(s)</label>
              {editing ? (
                <input
                  value={draft.previousSchools}
                  placeholder="e.g. Grand Rapids CC, Ferris State"
                  onChange={(e) => updateField("previousSchools", e.target.value)}
                />
              ) : (
                <p>{profile.previousSchools || "—"}</p>
              )}
            </div>
          </div>

          {/* Save Button */}
          {editing && (
            <div className="buttons">
              <span>{message}</span>
              <button className="button button-maroon" onClick={handleSave}>Save</button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
