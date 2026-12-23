import { useState } from 'react';
import type { FormEvent } from 'react';
import type { MaintenanceFormValues } from '../types';
import { getTodayDate } from '../utils/computers';

interface MaintenanceFormProps {
  onSubmit: (values: MaintenanceFormValues) => void;
}

type FormErrors = Partial<Record<keyof MaintenanceFormValues, string>>;

export function MaintenanceForm({ onSubmit }: MaintenanceFormProps) {
  const [date, setDate] = useState(getTodayDate());
  const [description, setDescription] = useState('');
  const [executor, setExecutor] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [saved, setSaved] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!date) {
      nextErrors.date = 'Укажите дату выполнения работ.';
    }

    if (description.trim().length < 3) {
      nextErrors.description = 'Опишите выполненные работы (не менее 3 символов).';
    }

    if (executor.trim().length < 2) {
      nextErrors.executor = 'Укажите исполнителя работ.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSaved(false);
      return;
    }

    onSubmit({
      date,
      description: description.trim(),
      executor: executor.trim(),
    });

    setDate(getTodayDate());
    setDescription('');
    setExecutor('');
    setSaved(true);
  };

  return (
    <form className="maintenance-form" onSubmit={handleSubmit} noValidate>
      <div className="maintenance-form__row">
        <label className="field" htmlFor="maintenance-date">
          <span className="field__label">Дата</span>
          <input
            id="maintenance-date"
            className="field__control"
            type="date"
            value={date}
            aria-invalid={Boolean(errors.date)}
            onChange={(event) => {
              setDate(event.target.value);
              setErrors((prev) => ({ ...prev, date: undefined }));
              setSaved(false);
            }}
          />
          {errors.date && (
            <span className="field__error" role="alert">
              {errors.date}
            </span>
          )}
        </label>

        <label className="field" htmlFor="maintenance-executor">
          <span className="field__label">Исполнитель</span>
          <input
            id="maintenance-executor"
            className="field__control"
            type="text"
            value={executor}
            placeholder="ФИО специалиста"
            aria-invalid={Boolean(errors.executor)}
            onChange={(event) => {
              setExecutor(event.target.value);
              setErrors((prev) => ({ ...prev, executor: undefined }));
              setSaved(false);
            }}
          />
          {errors.executor && (
            <span className="field__error" role="alert">
              {errors.executor}
            </span>
          )}
        </label>
      </div>

      <label className="field" htmlFor="maintenance-description">
        <span className="field__label">Описание работ</span>
        <textarea
          id="maintenance-description"
          className="field__control field__control--textarea"
          rows={3}
          value={description}
          placeholder="Например: чистка от пыли, замена термопасты"
          aria-invalid={Boolean(errors.description)}
          onChange={(event) => {
            setDescription(event.target.value);
            setErrors((prev) => ({ ...prev, description: undefined }));
            setSaved(false);
          }}
        />
        {errors.description && (
          <span className="field__error" role="alert">
            {errors.description}
          </span>
        )}
      </label>

      <div className="maintenance-form__actions">
        <button className="button button--primary" type="submit">
          Сохранить
        </button>
        {saved && (
          <span className="maintenance-form__success" role="status">
            Запись добавлена в историю обслуживания.
          </span>
        )}
      </div>
    </form>
  );
}
