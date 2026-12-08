import React, { Component } from 'react';
import { connect } from 'react-redux';
import moment from 'moment';

import Form from './Form';
import Modal from '../../Modal';

import { clearShows, updateShow } from '../../../redux/show';
import { setModalVisibility } from '../../../redux/modal';

import { diff } from 'deep-diff';

class EditModal extends Component {
  handleFormSubmit = (clearCachedShows = false) => {
    const { afterUpdate, clearShows, setModalVisibility } = this.props;
    setModalVisibility(null, false, null);
    if (typeof afterUpdate === 'function') {
      if (clearCachedShows) {
        // the series' schedule changed, so the shows already loaded (including instances, whose
        // master_time_id can change) may be out of date: drop them all and let afterUpdate fetch them again
        clearShows();
      }
      afterUpdate();
    }
  };

  assign = (obj, keyPath, value) => {
    const mongoosePath = keyPath.join('.');
    obj[mongoosePath] = value;
  };

  submit = values => {
    const { handleFormSubmit, props } = this;
    const { updateShow } = props;
    // if the series' time or repeat rule changes, all loaded shows are cleared and reloaded after saving
    let scheduleChanged = false;
    const {
      initial,
      initial: { _id },
    } = values;

    let finalObject = {};
    let updated = JSON.parse(JSON.stringify(values));
    delete updated.initial;
    let changes = diff(initial, updated);

    if (changes) {
      changes.forEach(difference => {
        this.assign(finalObject, difference.path, difference.rhs);
      });
    }

    if ('end_time_utc' in finalObject || 'start_time_utc' in finalObject) {
      if (!('end_time_utc' in finalObject)) {
        finalObject.end_time_utc = values.end_time_utc;
      }
      if (!('start_time_utc' in finalObject)) {
        finalObject.start_time_utc = values.start_time_utc;
      }
      if (
        !window.confirm(
          "You're changing the start/end time of a series, which means the start/end time of all future instances of this show will be modified with the new start/end time. Click OK to confirm.",
        )
      ) {
        return false;
      }
      scheduleChanged = true;
    }

    if (
      'repeat_rule.repeat_end_date' in finalObject ||
      'repeat_rule.repeat_start_date' in finalObject ||
      'repeat_rule_dropdown_value' in finalObject
    ) {
      scheduleChanged = true;
    }

    //START - this logic is duplicated on both NewShow/Modal and EditShow/Modal__Series
    if (
        finalObject['repeat_rule.repeat_end_date'] != null
      ) {
        //the repeat rule end date is only a date selector, we will adjust this value so the time passed to the back-end is at the end of day rather than the beginning of the day
        let repeatEndDate = moment(finalObject['repeat_rule.repeat_end_date']);
        repeatEndDate.endOf('day');
        finalObject['repeat_rule.repeat_end_date'] = repeatEndDate.toDate();
      }
      //END - this logic is duplicated on both NewShow/Modal and EditShow/Modal__Series

    updateShow(_id, finalObject, () => handleFormSubmit(scheduleChanged));
  };

  render() {
    const { submit, props } = this;
    const { modalVisibility, data } = props;

    return (
      <Modal isOpen={modalVisibility}>
        <Form onSubmit={submit} data={data} />
      </Modal>
    );
  }
}

export default connect(null, {
  clearShows,
  setModalVisibility,
  updateShow,
})(EditModal);
