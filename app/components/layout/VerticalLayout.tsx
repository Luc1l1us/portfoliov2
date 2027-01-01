import XBar from "../taskbar/xbar";

export default function VerticalLayout({ latestDevelopment, className = "" }) {
  return (
    <div className={className}>
      <XBar />
    </div>
  );
}
