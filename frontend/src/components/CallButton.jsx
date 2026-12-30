import { VideoIcon } from "lucide-react";

const CallButton = ({ handleVideoCall }) => {
  return (
    <button
      type="button"
      onClick={handleVideoCall}
      className="btn btn-success btn-sm text-white"
      aria-label="Start video call"
    >
      <VideoIcon className="size-5" />
    </button>
  );
};

export default CallButton;