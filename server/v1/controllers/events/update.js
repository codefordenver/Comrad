/**
 * @swagger
 *
 * /events/shows/{id}:
 *   parameters:
 *   - name: id
 *     in: path
 *     required: true
 *     example: 5f35a3e7783e63454ccdd9d9
 *     description: The id of the show series or instance to update
 *   put:
 *     tags:
 *     - Shows
 *     operationId: UpdateShow
 *     summary: Update
 *     security:
 *     - ApiKeyAuth: []
 *     description: |
 *       Update a show series or show instance.
 *
 *       If the time of a show series is updated with a new start/end time, the start/end time of all future occurrences will also be updated.
 *
 *       If `startDate` and `endDate` are provided in the request body, the API endpoint will return the show instances that occur between the start date and end date.
 *
 *       The following roles can access this API endpoint: `Admin`, `Full Access`, `Show Captain`. In addition, `DJ` users can access this endpoint for show series on which they are the host.
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *           example:
 *             show_details:
 *               guests:
 *               - Sample guest 1
 *               - Sample guest 2
 *       required: true
 *       description: "JSON object of properties to update"
 *     responses:
 *       200:
 *         content:
 *           application/json:
 *             schema:
 *               description: "The updated record. If an instance, the result will have information populated from the series."
 *               example:
 *               - repeat_rule:
 *                   byweekday:
 *                   - MO
 *                   - TU
 *                   - WE
 *                   - TH
 *                   - FR
 *                   repeat_start_date: '2020-11-03T16:30:00.000Z'
 *                   frequency: 2
 *                   repeat_end_date: '2020-11-03T18:00:00.000Z'
 *                 show_details:
 *                   host_type: User
 *                   guests:
 *                   - Sample guest 1
 *                   - Sample guest 2
 *                   title: Morning Sound Alternative
 *                   summary: Diverse and eclectic sounds, on the mellow side.
 *                   description: "<p>Diverse and eclectic sounds, on the mellow side. You'll hear
 *                     everything from Ambient Electronics to Reggae to Folk.</p>"
 *                   producer:
 *                   host:
 *                     on_air_name: DJ Cool Software
 *                     _id: 5f720bae0504f73464bd83eb
 *                     first_name: Comrad
 *                     last_name: Develpment
 *                   custom:
 *                     record_audio: '1'
 *                     url: morningsound
 *                     source: KGNU
 *                 status: active
 *                 _id: 5fa17ce4f13d484dc0922aef
 *                 start_time_utc: '2020-11-03T16:30:00Z'
 *                 end_time_utc: '2020-11-03T18:00:00Z'
 *                 is_recurring: false
 *                 created_at: '2020-11-03T15:53:08.207Z'
 *                 updated_at: '2020-11-03T15:53:08.207Z'
 *                 __v: 0
 *                 master_event_id:
 *                   repeat_rule:
 *                     byweekday:
 *                     - MO
 *                     - TU
 *                     - WE
 *                     - TH
 *                     - FR
 *                     repeat_start_date: '2011-03-28T15:30:00.000Z'
 *                     frequency: 2
 *                     repeat_end_date: '9999-01-01T06:00:00.000Z'
 *                   show_details:
 *                     host_type: User
 *                     guests:
 *                     -
 *                     title: Morning Sound Alternative
 *                     summary: Diverse and eclectic sounds, on the mellow side.
 *                     description: "<p>Diverse and eclectic sounds, on the mellow side. You'll hear
 *                       everything from Ambient Electronics to Reggae to Folk.</p>"
 *                     producer:
 *                     host:
 *                     custom:
 *                       record_audio: '1'
 *                       url: morningsound
 *                       source: KGNU
 *                   status: active
 *                   _id: 5f7211d1ab735642446f672c
 *                   start_time_utc: '2011-03-28T15:30:00.000Z'
 *                   end_time_utc: '2011-03-28T18:06:00.000Z'
 *                   is_recurring: true
 *                   created_at: '2020-09-28T16:39:45.464Z'
 *                   updated_at: '2020-09-28T16:39:45.464Z'
 *                   __v: 0
 *                 replace_event_date: '2020-11-03T16:30:00.000Z'
 *                 master_time_id: 5f7211d1ab735642446f672c-1604421000000
 *       401:
 *         description: The authentication you provided to access the API is invalid
 *       403:
 *         description: Your API key or account does not have permission to access this
 *       422:
 *         description: There was an issue with the data you provided. Check the response for more details.
 * /events/traffic/{id}:
 *   parameters:
 *   - name: id
 *     in: path
 *     required: true
 *     example: 5f7211f2ab735642446fee9c
 *     description: The id of the traffic series or instance to update
 *   put:
 *     tags:
 *     - Traffic
 *     operationId: UpdateTraffic
 *     summary: Update
 *     security:
 *     - ApiKeyAuth: []
 *     description: |
 *       Update a traffic series or show instance.
 *
 *       If the time of a traffic series is updated with a new start/end time, the start/end time of all future occurrences will also be updated.
 *
 *       If `startDate` and `endDate` are provided in the request body, the API endpoint will return the show instances that occur between the start date and end date.
 *
 *       The following roles can access this API endpoint: `Admin`, `Full Access`, `Underwriting`.
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *           example:
 *             traffic_details:
 *               description: This is an updated description
 *       required: true
 *       description: "JSON object of properties to update"
 *     responses:
 *       200:
 *         content:
 *           application/json:
 *             schema:
 *               description: "The updated record. If an instance, the result will have information populated from the series."
 *               example:
 *               - repeat_rule:
 *                   byweekday: []
 *                   repeat_start_date: '2020-11-03T22:00:00.000Z'
 *                   frequency: 3
 *                   repeat_end_date: '2020-11-03T22:00:00.000Z'
 *                 traffic_details:
 *                   type: Legal ID
 *                   title: Legal Id
 *                   description: This is an updated description
 *                   producer:
 *                   custom:
 *                     custom_property: custom value
 *                 status: active
 *                 _id: 5fa180826a7cc716704afe0f
 *                 start_time_utc: '2020-11-03T22:00:00Z'
 *                 end_time_utc: '2020-11-03T22:00:00Z'
 *                 is_recurring: false
 *                 created_at: '2020-11-03T16:08:34.371Z'
 *                 updated_at: '2020-11-03T16:08:34.371Z'
 *                 __v: 0
 *                 master_event_id:
 *                   repeat_rule:
 *                     byweekday: []
 *                     repeat_start_date: '2011-05-30T21:00:00.000Z'
 *                     frequency: 3
 *                     repeat_end_date: '9999-01-01T06:00:00.000Z'
 *                   traffic_details:
 *                     type: Legal ID
 *                     title: Legal Id
 *                     description: test desc
 *                     producer:
 *                     custom:
 *                       custom_property: custom value
 *                   status: active
 *                   _id: 5f7211f2ab735642446fee9c
 *                   start_time_utc: '2011-05-30T21:00:00.000Z'
 *                   end_time_utc: '2011-05-30T21:01:00.000Z'
 *                   is_recurring: true
 *                   created_at: '2020-09-28T16:40:18.625Z'
 *                   updated_at: '2020-09-28T16:40:18.625Z'
 *                   __v: 0
 *                 replace_event_date: '2020-11-03T22:00:00.000Z'
 *                 master_time_id: 5f7211f2ab735642446fee9c-1604440800000
 *       401:
 *         description: The authentication you provided to access the API is invalid
 *       403:
 *         description: Your API key or account does not have permission to access this
 *       422:
 *         description: There was an issue with the data you provided. Check the response for more details.
 */

const moment = require('moment-timezone');
const keys = require('../../config/keys');

const {
  utils: { customRepeatOptionsToRepeatRule, eventList, getModelForEventType },
  utils__mongoose: {
    determineHostType,
    findEventQueryByDateRange,
    populateShowHost,
    populateMasterEvent,
  },
} = require('./utils');

const RRULE_WEEKDAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];

// Works out how a series' new start/end time should be applied to its instances and to its repeat rule.
//
// The edit form starts from the occurrence that was clicked and changes the time on that same date, so the
// change is measured as the difference between the old and new times of day on the same date: moving a show
// from 6 AM to 8 PM is 14 hours later, not 10 hours earlier on the previous day.
//
// The repeat rule has to move too: rrule generates dates from repeat_rule.repeat_start_date, and byweekday
// (and bymonthday) refer to repeat_start_date's day in UTC, so if those keep the old time, a large time
// change makes the series appear on the wrong day.
function getSeriesTimeChange(originalEvent, updatedEvent) {
  const tz = keys.stationTimeZone;
  const minutesIntoDay = m => m.hours() * 60 + m.minutes();

  const originalStart = moment(originalEvent.start_time_utc).tz(tz);
  const updatedStart = moment(updatedEvent.start_time_utc).tz(tz);

  const differenceStartTime =
    minutesIntoDay(updatedStart) - minutesIntoDay(originalStart);

  // end times move with the start time, plus any change in the show's length
  const originalDurationMinutes = moment(originalEvent.end_time_utc).diff(
    moment(originalEvent.start_time_utc),
    'minutes',
  );
  const updatedDurationMinutes = moment(updatedEvent.end_time_utc).diff(
    moment(updatedEvent.start_time_utc),
    'minutes',
  );
  const differenceEndTime =
    differenceStartTime + updatedDurationMinutes - originalDurationMinutes;

  let repeatRuleUpdates = null;
  const repeatRule = updatedEvent.repeat_rule;
  if (
    differenceStartTime !== 0 &&
    repeatRule != null &&
    repeatRule.repeat_start_date != null
  ) {
    const repeatStartDate = moment(repeatRule.repeat_start_date).tz(tz);

    // the date the series' first occurrence is currently shown on: the series' time of day on the date
    // nearest to repeat_start_date (the same choice combineDayAndTime makes when generating occurrences)
    let shownStart = null;
    [-1, 0, 1].forEach(days => {
      const candidate = repeatStartDate
        .clone()
        .add(days, 'days')
        .hours(originalStart.hours())
        .minutes(originalStart.minutes())
        .seconds(0)
        .milliseconds(0);
      if (
        shownStart == null ||
        Math.abs(candidate.diff(repeatStartDate)) <
          Math.abs(shownStart.diff(repeatStartDate))
      ) {
        shownStart = candidate;
      }
    });

    // the new repeat start date: that same date, at the new start time
    const newRepeatStartDate = shownStart
      .clone()
      .hours(updatedStart.hours())
      .minutes(updatedStart.minutes());

    repeatRuleUpdates = {
      'repeat_rule.repeat_start_date': newRepeatStartDate.toDate(),
    };

    // shift byweekday/bymonthday if the repeat start date is now on a different day in UTC
    const dayShift = moment
      .utc(newRepeatStartDate)
      .startOf('day')
      .diff(moment.utc(repeatRule.repeat_start_date).startOf('day'), 'days');

    if (dayShift !== 0) {
      if (Array.isArray(repeatRule.byweekday) && repeatRule.byweekday.length > 0) {
        repeatRuleUpdates['repeat_rule.byweekday'] = repeatRule.byweekday.map(
          day => {
            const index = RRULE_WEEKDAYS.indexOf(day);
            if (index === -1) {
              console.error('Unexpected byweekday value, not shifting it:', day);
              return day;
            }
            return RRULE_WEEKDAYS[(((index + dayShift) % 7) + 7) % 7];
          },
        );
      }
      if (typeof repeatRule.bymonthday === 'number' && repeatRule.bymonthday > 0) {
        const newMonthDay = repeatRule.bymonthday + dayShift;
        if (newMonthDay >= 1 && newMonthDay <= 31) {
          repeatRuleUpdates['repeat_rule.bymonthday'] = newMonthDay;
        } else {
          console.error(
            'Could not shift bymonthday',
            repeatRule.bymonthday,
            'by',
            dayShift,
            'days for event',
            updatedEvent._id,
          );
        }
      }
    }
  }

  console.log('getSeriesTimeChange', originalEvent, updatedEvent, differenceStartTime, differenceEndTime, repeatRuleUpdates);

  return { differenceStartTime, differenceEndTime, repeatRuleUpdates };
}

// Works out how one instance of a series changes when the series' time changes.
//
// An instance is matched to the series occurrence it replaces by replace_event_date, and start_time_utc /
// end_time_utc are when it actually airs. Because the series' occurrences are regenerated at the new time,
// every instance's replace_event_date moves with them, but:
// - active instances that started in the past keep their start and end times, so past shows stay at the time
//   they actually aired. Their repeat_rule start/end dates are widened to cover both the old time and the
//   series' new time, so date range queries for either time still find the instance (findEventQueryByDateRange
//   matches on those fields) and it hides the regenerated occurrence instead of showing next to it.
// - future instances and cancelled ('deleted') instances move to the new time.
function getInstanceTimeUpdates(
  instance,
  differenceStartTime,
  differenceEndTime,
  updatedDurationMs,
  now,
) {
  if (instance.replace_event_date == null) {
    return null;
  }
  const startTime = new Date(instance.start_time_utc).getTime();
  const endTime = new Date(instance.end_time_utc).getTime();
  const newReplaceEventDate =
    new Date(instance.replace_event_date).getTime() +
    differenceStartTime * 60 * 1000;

  if (instance.status === 'active' && startTime < new Date(now).getTime()) {
    return {
      replace_event_date: new Date(newReplaceEventDate),
      'repeat_rule.repeat_start_date': new Date(
        Math.min(startTime, newReplaceEventDate),
      ),
      'repeat_rule.repeat_end_date': new Date(
        Math.max(endTime, newReplaceEventDate + updatedDurationMs),
      ),
    };
  }

  const newStartTime = startTime + differenceStartTime * 60 * 1000;
  const newEndTime = endTime + differenceEndTime * 60 * 1000;
  console.log('getInstanceTimeUpdates', instance);

  let returnValue = {
    start_time_utc: new Date(newStartTime),
    end_time_utc: new Date(newEndTime),
    replace_event_date: new Date(newReplaceEventDate),
    'repeat_rule.repeat_start_date': new Date(newStartTime),
    'repeat_rule.repeat_end_date': new Date(newEndTime),
  };

  console.log('returning for getInstanceTImeUpdates:',returnValue);

  return returnValue;
}

async function update(req, res) {
  let { body } = req;
  let {
    body: { startDate, endDate },
  } = req;
  const { eventType, id } = req.params;

  startDate = startDate ? startDate : null;
  endDate = endDate ? endDate : null;

  const dbModel = getModelForEventType(eventType);
  if (!dbModel) {
    res.send(404);
    return;
  }

  console.log('Calling events > update:', id, body);

  if (eventType === 'traffic') {
    // set the end date/time to the start date/time
    body.end_time_utc = body.start_time_utc;
  }

  let originalEvent = await dbModel.findOne({ _id: id });

  if (
    originalEvent.master_event_id === null ||
    typeof originalEvent.master_event_id === 'undefined'
  ) {
    // we are updating a series, so we will need to check a few extra things

    if (
      (body.start_time_utc && !body.end_time_utc) ||
      (!body.start_time_utc && body.end_time_utc)
    ) {
      return res.status(422).json({
        message:
          'When updating a series with new values for start_time_utc or end_time_utc, you must provide both start_time_utc and end_time_utc, not just one.',
      });
    }

    //update repeat rule, if it was changed
    if ('repeat_rule_dropdown_value' in body && body.repeat_rule_dropdown_value) {
      if (typeof originalEvent === 'undefined') {
        originalEvent = await dbModel.findOne({ _id: id });
      }

      let parsedDropdownValue = JSON.parse(body.repeat_rule_dropdown_value);

      if (parsedDropdownValue.name == 'Custom') {
        body.repeat_rule = {
          ...originalEvent.repeat_rule,
          ...body.repeat_rule,
          ...customRepeatOptionsToRepeatRule(body),
        };
      } else {
        body.repeat_rule = {
          ...originalEvent.repeat_rule,
          ...body.repeat_rule,
          ...parsedDropdownValue,
        };
      }

      //sometimes the key 'repeat_rule.repeat_end_date' is passed rather than 'repeat_end_date' under a 'repeat_rule' object
      if ('repeat_rule.repeat_end_date' in body) {
        body.repeat_rule.repeat_end_date = body['repeat_rule.repeat_end_date'];
        delete body['repeat_rule.repeat_end_date'];
      }
      if ('repeat_rule.repeat_start_date' in body) {
        body.repeat_rule.repeat_start_date = body['repeat_rule.repeat_start_date'];
        delete body['repeat_rule.repeat_start_date'];
      }

      if (!body.repeat_rule.repeat_end_date) {
        body.repeat_rule.repeat_end_date = new Date('9999-01-01T06:00:00.000Z');
      }

      Object.keys(body).forEach(k => {
        if (k.indexOf('repeat_rule.') !== -1) {
          console.error('Unexpected key for updating event: ', k);
          // if that error above fires, maybe we need something like this:
          // delete body['repeat_rule.repeat_start_date'];
          // delete body['repeat_rule.repeat_start_date'];
        }
      });
     
      
      
    }
  }

  // unfold the show_details and traffic_details objects so it does not overrwrite any existing fields
  if (typeof body.show_details === 'object') {
    Object.keys(body.show_details).forEach(function(key) {
      body['show_details.' + key] = body.show_details[key];
    });
    delete body.show_details;
  }
  if (typeof body.traffic_details === 'object') {
    Object.keys(body.traffic_details).forEach(function(key) {
      body['traffic_details.' + key] = body.traffic_details[key];
    });
    delete body.traffic_details;
  }

  body = await determineHostType(body);

  console.log('updating event');
  console.log(body);

  const updatedEvent = await dbModel.findOneAndUpdate({ _id: id }, body, {
    new: true,
  });

  console.log('finished updating event');

  if (
    originalEvent.master_event_id === null ||
    typeof originalEvent.master_event_id === 'undefined'
  ) {
    // we are updating a series, so we will need to check a few extra things

    //if date/time was changed, update the series' repeat rule and the times of all instances that occur in the future
    if (
      originalEvent != null &&
      (new Date(originalEvent.start_time_utc).getTime() !==
        new Date(updatedEvent.start_time_utc).getTime() ||
        new Date(originalEvent.end_time_utc).getTime() !==
          new Date(updatedEvent.end_time_utc).getTime())
    ) {
      const {
        differenceStartTime,
        differenceEndTime,
        repeatRuleUpdates,
      } = getSeriesTimeChange(originalEvent, updatedEvent);

      if (repeatRuleUpdates != null) {
        await dbModel.update({ _id: id }, { $set: repeatRuleUpdates });
      }

      const updatedDurationMs =
        new Date(updatedEvent.end_time_utc).getTime() -
        new Date(updatedEvent.start_time_utc).getTime();
      const now = new Date();

      // every instance of the series, past or future, has to move its replace_event_date so it keeps
      // matching the series occurrence it replaces
      let documentsToUpdate = await dbModel.find({ master_event_id: id });
      for (let i = 0; i < documentsToUpdate.length; i++) {
        let d = documentsToUpdate[i];
        const instanceUpdates = getInstanceTimeUpdates(
          d,
          differenceStartTime,
          differenceEndTime,
          updatedDurationMs,
          now,
        );
        if (instanceUpdates != null) {
          await dbModel.update({ _id: d._id }, { $set: instanceUpdates });
        }
      }
    }
  }

  if (!startDate || !endDate) {
    startDate = updatedEvent.start_time_utc;
    endDate = updatedEvent.end_time_utc;
  }

  let filter = {
    $and: [
      findEventQueryByDateRange(startDate, endDate),
      {
        $or: [{ _id: id }, { master_event_id: id }],
      },
    ],
  };

  let showResults = await dbModel
    .find(filter)
    .populate(populateShowHost())
    .populate(populateMasterEvent())
    .catch(function(err) {
      console.log('error updating series:');
      console.log(err);
    });
  res.json(eventList(showResults, startDate, endDate));
}

module.exports = update;
