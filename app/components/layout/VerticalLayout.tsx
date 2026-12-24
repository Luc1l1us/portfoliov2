import Taskbar from "../taskbar";

export default function VerticalLayout({ latestDevelopment, className = "" }) {
  return (
    <div className={className}>
      <Taskbar layout={"vertical"} />
    </div>
  );
}
