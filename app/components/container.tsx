export default function Container({ containername, children, className = "" }) {
  return (
    <div
      className={
        containername === "projects"
          ? "flex flex-col dark:text-white"
          : containername === "section"
            ? "flex flex-col navigation gap-3 mt-2 md:mt-3 md:ml-2 md:mr-2 bg-silver-base rounded-md lg:w-full sm:mr-0 sm:ml-0 dark:bg-black-100 dark:border dark:border-white dark:text-white"
            : containername === "github"
              ? "flex lg:hidden flex-col dark:text-white"
              : "flex dark:text-white "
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
        <div className={`${containername}-title ml-2 mt-2 sm:ml-6 sm:mt-6`}>
          {containername}
        </div>
        {["section", "contact", "about", "skills", "github"].includes(
          containername,
        ) ? (
          <div className="mt-2 sm:mt-5 ml-6 mr-6 mb-6">{children}</div>
        ) : (
          children
        )}
      </section>
    </div>
  );
}
