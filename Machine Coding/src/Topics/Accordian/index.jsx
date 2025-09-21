import React, { useState } from "react";
import AccordianItem from "./AccordianItem";
import AccordianGroup from "./AAcordian";

// Simple create a componet with accordian title and description.
// Render the description conditinality
// this monolithic component
// * Need to try Composable Components
// Composable component architecture solves that by breaking down UI into small building blocks that work together.
// Instead of one big component, we expose primitives like <Accordion>, <AccordionTitle>, and <AccordionContent>.
// Each has a single responsibility, and the parent coordinates them using React Context or props.
{
  /* <Accordion>
  <AccordionTitle>FAQ</AccordionTitle>
  <AccordionContent>
    <p>Answer goes here</p>
    <button>Extra Action</button>
  </AccordionContent>
</Accordion>; */
}

const Accordian = () => {
  const [currentActive, setCurrentActive] = useState(1);
  const handleClick = (val) => {
    setCurrentActive((prev) => (prev === val ? null : val));
  };
  return (
    <div className="flex justify-center items-center mt-4 w-full h-full">
      <div className="w-[500px]">
        <AccordianItem
          id="1"
          title={"Question number 2"}
          body={
            "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Magni dolorum eos ad vitae nisi tenetur quidem quaerat accusantium, eaque dignissimos debitis hic aperiam saepe maxime ducimus quis! Illum, amet earum."
          }
          handleClick={handleClick}
          currentActive={currentActive}
        />
        <AccordianItem
          id="2"
          title={"Question number 2"}
          body={
            "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Magni dolorum eos ad vitae nisi tenetur quidem quaerat accusantium, eaque dignissimos debitis hic aperiam saepe maxime ducimus quis! Illum, amet earum."
          }
          handleClick={handleClick}
          currentActive={currentActive}
        />
        <AccordianGroup>
          <AccordianGroup.Group id="1">
            <AccordianGroup.Title>this is titn 1</AccordianGroup.Title>
            <AccordianGroup.Description>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum
              unde adipisci, qui at saepe, illum eius explicabo non beatae
              numquam cum quod perspiciatis ducimus veniam consectetur.
              Perferendis dolore saepe cupiditate.
            </AccordianGroup.Description>
          </AccordianGroup.Group>
          <AccordianGroup.Group id="2">
            <AccordianGroup.Title>this is title 2</AccordianGroup.Title>
            <AccordianGroup.Description>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum
              unde adipisci, qui at saepe, illum eius explicabo non beatae
              numquam cum quod perspiciatis ducimus veniam consectetur.
              Perferendis dolore saepe cupiditate.
            </AccordianGroup.Description>
          </AccordianGroup.Group>
        </AccordianGroup>
      </div>
    </div>
  );
};

export default Accordian;

const Toggle = () => {};

{
  /* <Accordion collapsible>
  <Accordion.Item id="1">
    <Accordion.Toggle>Devtools Tech? 🤔</Accordion.Toggle>
    <Accordion.Panel>
      The aim with Devtools Tech is to create a platform for Frontend Engineers
      where we all can improve, invest in ourselves, and grow by learning from
      high quality real world programming content. This is a platform where you
      can practice actual interview questions, watch courses, read blogs, and
      keep track of your progress across various domains and topics.
    </Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item id="2">
    <Accordion.Toggle>Is it Free?</Accordion.Toggle>
    <Accordion.Panel>
      Yes, the platform and YouTube both are completely free!
    </Accordion.Panel>
  </Accordion.Item>
</Accordion>; */
}
