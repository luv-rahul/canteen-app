import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { closeCreateStudentModal } from '../../store/slices/modalSlice';
import { addStudent } from '../../store/slices/studentsSlice';

interface FormValues { name: string; }

export default function CreateStudentModal() {
  const dispatch = useAppDispatch();
  const { open } = useAppSelector(s => s.modal.createStudentModal);
  const { creating } = useAppSelector(s => s.students);

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<FormValues>({
    defaultValues: { name: '' },
  });

  const nameVal = watch('name') || '';
  const preview = nameVal.trim().slice(0, 3).toUpperCase().padEnd(3, 'X') + '****';

  useEffect(() => { if (!open) reset(); }, [open, reset]);

  const onSubmit = async (values: FormValues) => {
    const result = await dispatch(addStudent({ name: values.name.trim() }));
    if (addStudent.fulfilled.match(result)) {
      toast.success(`Student "${result.payload.name}" created!`);
      dispatch(closeCreateStudentModal());
    } else {
      toast.error('Failed to create student');
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) dispatch(closeCreateStudentModal()); }}
    >
      <div className="bg-dark-800 border border-dark-500 rounded-2xl w-full max-w-md p-6 animate-modal-in shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display font-bold text-dark-50 text-lg">Add New Student</h2>
            <p className="text-dark-300 text-sm mt-0.5">Referral code is auto-generated</p>
          </div>
          <button
            className="btn-ghost w-8 h-8 flex items-center justify-center rounded-lg"
            onClick={() => dispatch(closeCreateStudentModal())}
          >✕</button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          {/* Name */}
          <div>
            <label className="label">Full Name</label>
            <input
              className="input-field"
              placeholder="e.g. Aarav Sharma"
              autoFocus
              {...register('name', {
                required: 'Name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' },
                maxLength: { value: 60, message: 'Name is too long' },
              })}
            />
            {errors.name && <p className="error-text">{errors.name.message}</p>}
          </div>

          {/* Referral preview */}
          {nameVal.trim().length >= 1 && (
            <div className="bg-dark-700 rounded-xl p-4 border border-dark-500 flex items-center justify-between animate-fade-in">
              <div>
                <p className="label mb-0.5">Referral Code Preview</p>
                <p className="font-mono font-bold text-orange-400 text-lg tracking-widest">{preview}</p>
              </div>
              <span className="text-dark-300 text-xs">auto-generated</span>
            </div>
          )}

          <div className="flex gap-3 pt-1">
            <button type="button" className="btn-secondary flex-1" onClick={() => dispatch(closeCreateStudentModal())}>
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2" disabled={creating}>
              {creating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating…
                </>
              ) : (
                'Create Student'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
