import React from "react";
import PropTypes from "prop-types";

import * as dates from "date-arithmetic";
// import events from "../events";
import { Calendar, Views, Navigate } from "react-big-calendar";
import TimeGrid from "react-big-calendar/lib/TimeGrid";
// import ExampleControlSlot from '../ExampleControlSlot'

const events = [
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
    id: 6,
    title: "issue 1",
    start: new Date(2021, 10, 12),
    end: new Date(2021, 10, 12),
    desc: "Pre-meeting meeting, to prepare for the meeting",
  },
  {
    id: 6,
    title: "issue 2",
    start: new Date(2021, 10, 12),
    end: new Date(2021, 10, 12),
    desc: "Pre-meeting meeting, to prepare for the meeting",
  },
];

class MyMonth extends React.Component {
  render() {
    let {
      date,
      localizer,
      min = localizer.startOf(new Date(), "day"),
      max = localizer.endOf(new Date(), "day"),
      scrollToTime = localizer.startOf(new Date(), "day"),
    } = this.props;
    let range = MyMonth.range(date, { localizer });

    return (
      <TimeGrid
        {...this.props}
        range={range}
        eventOffset={15}
        localizer={localizer}
        min={min}
        max={max}
        scrollToTime={scrollToTime}
      />
    );
  }
}

MyMonth.propTypes = {
  date: PropTypes.instanceOf(Date).isRequired,
  localizer: PropTypes.any,
  min: PropTypes.instanceOf(Date),
  max: PropTypes.instanceOf(Date),
  scrollToTime: PropTypes.instanceOf(Date),
};

MyMonth.range = (date, { localizer }) => {
  let start = date;
  let end = dates.add(start, 7 * 4, "day");

  let current = start;
  let range = [];

  while (localizer.lte(current, end, "day")) {
    range.push(current);
    current = localizer.add(current, 7, "day");
  }

  return range;
};

MyMonth.navigate = (date, action, { localizer }) => {
  switch (action) {
    case Navigate.PREVIOUS:
      return localizer.add(date, -7, "day");

    case Navigate.NEXT:
      return localizer.add(date, 7, "day");

    default:
      return date;
  }
};

MyMonth.title = (date) => {
  return `My awesome week: ${date.toLocaleDateString('pt-PT')}`;
  // return "XX";
};

// let CustomView = ({ localizer }) => (
//   <React.Fragment>
//     <Calendar
//       events={events}
//       localizer={localizer}
//       defaultView={Views.WEEK}
//       defaultDate={new Date(2015, 3, 1)}
//       views={{ week: MyWeek }}
//     />
//   </React.Fragment>
// );

export default MyMonth;
