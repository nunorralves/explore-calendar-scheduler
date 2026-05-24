import React, { Component } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import "./App.css";
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
import "react-big-calendar/lib/css/react-big-calendar.css";
import MyMonth from "./MyMonth";

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

class AppBigCalendar extends Component {
  state = {
    events: [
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
    ],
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
    return (
      <div className='App'>
        <DnDCalendar
          defaultDate={moment().toDate()}
          defaultView='week'
          events={this.state.events}
          localizer={localizer}
          onEventDrop={this.onEventDrop}
          onEventResize={this.onEventResize}
          resizable
          style={{ height: "100vh" }}
          views={{
            day: true,
            week: true,
            month: MyMonth,
            day: true,
          }}
          messages={{ month: "MMONTH" }}
        />
      </div>
    );
  }
}

export default AppBigCalendar;
