import XBar from "../taskbar/xbar";
import Image from "next/image";
import ProfileImage from "../../../assets/drawingpfp.png";
import Container from "../container";
import sections from "../../data/section";
import Sections from "../sections";
import skills from "../../data/skills";
import Skills from "../skills";

export default function VerticalLayout({ latestDevelopment, className = "" }) {
  return (
    <div className={className}>
      <XBar />
      <div className="flex flex-col first-column font-ubuntu rounded-md bg-silver-100 dark:bg-black">
        <div className="profile-container ml-2 mr-2 mt-2 flex items-left bg-silver-base rounded-md dark:bg-black-100 dark:border dark:border-white dark:text-white">
          <div className="profile-image  h-12 w-12 sm:block">
            <Image src={ProfileImage} alt="Profile Image"></Image>
          </div>
          <div className="profile-text-container flex grow flex-col place-content-start ml-5">
            <p className="font-bold lg:text-base">Edzie Mari Navarra</p>
            <p className="lg:text-base">Software Developer</p>
          </div>
        </div>
        <Container
          containername="section"
          className="flex navigation gap-4 mt-2 bg-silver-base rounded-md"
        >
          {sections.map((section) => (
            <Sections key={section.sectionname} {...section} />
          ))}
        </Container>
        <Container
          containername="skills"
          className="flex flex-col navigation gap-4 mt-3 bg-silver-base rounded-md w-full h-full"
        >
          {skills.map((skill) => (
            <Skills
              key={skill.name}
              skillsecname={skill.name}
              techbadges={skill.techbadges}
            />
          ))}
        </Container>
      </div>
      {/* second column */}
    </div>
  );
}
