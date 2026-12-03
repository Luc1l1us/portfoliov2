export default function Container({ containername, children, className = "" }) {
  return (
    <div
      className={
        containername === "projects"
          ? "flex flex-col dark:text-white"
          : containername === "section"
            ? "flex flex-col navigation gap-3 mt-3 bg-silver-base rounded-md w-full h-full dark:bg-black-100 dark:border dark:border-white dark:text-white"
            : "flex dark:text-white"
      }
    >
      <section
        id={containername}
        className={
          ["", "github"].includes(containername)
            ? `${containername}-container bg-silver-base rounded-md dark:bg-black-100 dark:border dark:border-white dark:text-white`
            : containername === "section"
              ? `${containername}-container`
              : `${containername}-container bg-silver-base rounded-md mt-3 dark:bg-black-100 dark:border dark:border-white`
        }
      >
        <div className={`${containername}-title ml-6 mt-6`}>
          {containername}
        </div>
        {["section", "contact", "about", "github", "skills"].includes(
          containername,
        ) ? (
          <div className="mt-5 ml-6 mr-6 mb-6">{children}</div>
        ) : containername === "section" ? (
          <div className="flex flex-col lg:ml-6 gap-1 mt-3">{children}</div>
        ) : (
          children
        )}
      </section>
    </div>
  );
}
