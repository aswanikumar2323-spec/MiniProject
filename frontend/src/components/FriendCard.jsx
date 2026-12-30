import React from "react";
import { LANGUAGE_TO_FLAG } from "../constants/index.js";
import { Link } from "react-router";
const FriendCard = ({ friend }) => {
  return (
    <div className="card bg-base-200 hover:shadow-md transition-shadow">
      <div className="card-body p-4 ">
        <div className="avatar">
          <div className="w-12 h-12 rounded-full overflow-hidden">
            <img
              src={friend.profilePic}
              alt={friend.fullName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="badge badge-secondary text-xs">
            {getLanguageFlag(friend.nativeLanguage)}
            Native:{friend.nativeLanguage}
          </span>
          <span className="badge badge-outline text-xs">
            {getLanguageFlag(friend.learningLanguage)}
            Learning:{friend.learningLanguage}
          </span>
        </div>
        <Link to={`/chat/${friend._id}`} className="btn-outline w-full">
          Message
        </Link>
      </div>
    </div>
  );
};

export default FriendCard;

export function getLanguageFlag(langauage) {
  if (!langauage) return null;
  const langLower = langauage.toLowerCase();
  const countryCode = LANGUAGE_TO_FLAG[langLower];

  if (countryCode) {
    return (
      <img
        src={`https://flagcdn.com/24x18/${countryCode}.png`}
        alt={`${langLower} flag`}
        className="h-3 mr-1 inline-block"
      />
    );
  }

  return null;
}
