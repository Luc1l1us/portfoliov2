export default function Container({ containername, children, className = "" }) {
  return (
    <div
      className={
        containername === "projects"
          ? "flex flex-col dark:text-white"
          : containername === "section"
            ? "flex flex-col navigation gap-3 mt-3 bg-silver-base rounded-md w-full h-full dark:bg-black-100 dark:border dark:border-white dark:text-white"
            : containername === "github"
              ? "flex lg:hidden flex-col dark:text-white"
              : "flex dark:text-white"
      }
    >
      <section
        id={containername}
        className={
          [""].includes(containername)
            ? `${containername}-container bg-silver-base rounded-md dark:bg-black-100 dark:border dark:border-white dark:text-white`
            : containername === "section"
              ? `${containername}-container`
              : `${containername}-container bg-silver-base rounded-md mt-3 dark:bg-black-100 dark:border dark:border-white`
        }
      >
        <div className={`${containername}-title sm:ml-6 sm:mt-6`}>
          {containername}
        </div>
        {["section", "contact", "about", "skills", "github"].includes(
          containername,
        ) ? (
          <div className="sm:mt-5 sm:ml-6 sm:mr-6 sm:mb-6">{children}</div>
        ) : containername === "section" ? (
          <div className="flex flex-col lg:ml-6 gap-1 mt-3">{children}</div>
        ) : (
          children
        )}
      </section>
    </div>
  );
}
