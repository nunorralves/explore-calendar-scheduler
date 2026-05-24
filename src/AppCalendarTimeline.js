import React, { Component } from "react";
// import moment from "moment-timezone";
import moment from "moment";

import Timeline, {
  TimelineHeaders,
  SidebarHeader,
  DateHeader,
} from "react-calendar-timeline/lib";
import "react-calendar-timeline/lib/Timeline.css";
import "./App.css";

var keys = {
  groupIdKey: "id",
  groupTitleKey: "title",
  groupRightTitleKey: "rightTitle",
  itemIdKey: "id",
  itemTitleKey: "title",
  itemDivTitleKey: "title",
  itemGroupKey: "group",
  itemTimeStartKey: "start",
  itemTimeEndKey: "end",
  groupLabelKey: "title",
};

let groups = [];
for (let i = 0; i < 5; i++) {
  groups.push({
    id: `${i + 1}`,
    title: "title",
    rightTitle: "right title",
    bgColor: "#0000ff",
  });
}

moment.locale("pt");
moment.updateLocale("pt", {
  week: {
    dow: 1, // First day of week is Monday
    doy: 4, // First week of year must contain 4 January (7 + 1 - 4)
  },
});
var minTime = moment().add(-6, "months").valueOf();
var maxTime = moment().add(6, "months").valueOf();

const moveResizeValidator = (action, item, time, resizeEdge) => {
  if (time < new Date().getTime()) {
    var newTime =
      Math.ceil(new Date().getTime() / (15 * 60 * 1000)) * (15 * 60 * 1000);
    return newTime;
  }

  return time;
};

// this limits the timeline to -6 months ... +6 months
const handleTimeChange = (
  visibleTimeStart,
  visibleTimeEnd,
  updateScrollCanvas
) => {
  console.log(minTime, maxTime, visibleTimeStart, visibleTimeEnd);
  if (visibleTimeStart < minTime && visibleTimeEnd > maxTime) {
    updateScrollCanvas(minTime, maxTime);
  } else if (visibleTimeStart < minTime) {
    updateScrollCanvas(minTime, minTime + (visibleTimeEnd - visibleTimeStart));
  } else if (visibleTimeEnd > maxTime) {
    updateScrollCanvas(maxTime - (visibleTimeEnd - visibleTimeStart), maxTime);
  } else {
    updateScrollCanvas(visibleTimeStart, visibleTimeEnd);
  }
};

class AppCalendarTimeline extends Component {
  state = {
    groups: groups,
    items: [
      // {
      //   title: "Some title",
      //   start: moment().toDate(),
      //   end: moment().add(1, "days").toDate(),
      // },
      // {
      //   id: 6,
      //   title: "Meeting",
      //   start: new Date(2021, 10, 12, 10, 30, 0, 0),
      //   end: new Date(2021, 10, 12, 12, 30, 0, 0),
      //   desc: "Pre-meeting meeting, to prepare for the meeting",
      // },
      {
        id: 1,
        group: 2,
        title: "issue 1",
        start: new Date(2021, 10, 12, 0),
        end: new Date(2021, 10, 12, 1),
        desc: "Pre-meeting meeting, to prepare for the meeting",
      },
      {
        id: 2,
        group: 2,
        title: "issue 2",
        start: new Date(2021, 10, 12, 12),
        end: new Date(2021, 10, 12, 13),
        desc: "Pre-meeting meeting, to prepare for the meeting",
      },
    ],
    defaultTimeStart: moment().startOf("week").subtract(1, "week").toDate(),
    defaultTimeEnd: moment().endOf("week").add(4, "week").toDate(),
  };

  onEventResize = (data) => {
    const { start, end } = data;

    this.setState((state) => {
      state.events[0].start = start;
      state.events[0].end = end;
      return { events: [...state.events] };
    });
  };

  onEventDrop = (data) => {
    console.log("Event Drop", data);
    const { start, end, event } = data;

    const { events } = this.state;

    const idx = events.indexOf(event);
    const updatedEvent = { ...event, start, end };

    const nextEvents = [...events];
    nextEvents.splice(idx, 1, updatedEvent);

    this.setState({
      events: nextEvents,
    });
  };

  render() {
    const { groups, items, defaultTimeStart, defaultTimeEnd } = this.state;

    console.log(defaultTimeStart, defaultTimeEnd);
    return (
      <Timeline
        groups={groups}
        items={items}
        keys={keys}
        sidebarContent={<div>Above The Left</div>}
        itemsSorted
        itemTouchSendsClick={false}
        stackItems
        itemHeightRatio={0.75}
        showCursorLine
        canMove={false}
        canResize={true}
        defaultTimeStart={defaultTimeStart}
        defaultTimeEnd={defaultTimeEnd}
        moveResizeValidator={moveResizeValidator}
        onTimeChange={handleTimeChange}
      >
        <TimelineHeaders className='sticky'>
          <SidebarHeader>
            {({ getRootProps }) => {
              return <div {...getRootProps()}>Left</div>;
            }}
          </SidebarHeader>
          {/* <DateHeader unit='week' /> */}
          <DateHeader
            unit='week'
            labelFormat='C\W w (dd D/MM)'
            style={{ height: 50 }}
            data={{ someData: "example" }}
            // intervalRenderer={({ getIntervalProps, intervalContext, data }) => {
            //   return (
            //     <div {...getIntervalProps()}>
            //       {intervalContext.intervalText}
            //       {data}
            //     </div>
            //   );
            // }}
          />
          <DateHeader />
        </TimelineHeaders>
      </Timeline>
    );
  }
}

export default AppCalendarTimeline;
