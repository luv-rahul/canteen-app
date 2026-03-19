import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { closeOrderModal } from '../../store/slices/modalSlice';
import { placeOrder } from '../../store/slices/ordersSlice';
import { loadStudents } from '../../store/slices/studentsSlice';
import { incrementOrdersCount } from '../../store/slices/snacksSlice';
import { updateStudentSpend } from '../../store/slices/studentsSlice';

interface FormValues {
  studentId: string;
  quantity: string; // ✅ string — HTML radio always returns string
}

export default function OrderModal() {
  const dispatch = useAppDispatch();
  const { open, snack } = useAppSelector(s => s.modal.orderModal);
  const { items: students, loading: studentsLoading } = useAppSelector(s => s.students);
  const { placing, error } = useAppSelector(s => s.orders);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { studentId: '', quantity: '1' }, // ✅ string default
  });

  const quantityStr = watch('quantity') ?? '1';
  const quantity = parseInt(quantityStr, 10) || 1; // ✅ parseInt not Number()
  const total = snack ? snack.price * quantity : 0;

  useEffect(() => {
    if (open) dispatch(loadStudents()); // ✅ always reload on open
  }, [open, dispatch]);

  useEffect(() => {
    if (!open) reset({ studentId: '', quantity: '1' });
  }, [open, reset]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const onSubmit = async (values: FormValues) => {
    if (!snack) return;
    const qty = parseInt(values.quantity, 10); // ✅ parse string → number for API

    const result = await dispatch(
      placeOrder({ studentId: values.studentId, snackId: snack._id, quantity: qty })
    );

    if (placeOrder.fulfilled.match(result)) {
      dispatch(incrementOrdersCount({ snackId: snack._id, qty }));
      dispatch(updateStudentSpend({ studentId: values.studentId, amount: total }));
      toast.success(`✅ Order placed! ₹${total} for ${snack.name}`);
      dispatch(closeOrderModal());
    } else {
      // ✅ Show error toast if API fails
      toast.error((result.payload as string) || 'Failed to place order');
    }
  };

  if (!open || !snack) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) dispatch(closeOrderModal()); }}
    >
      <div className="bg-dark-800 border border-dark-500 rounded-2xl w-full max-w-md p-6 animate-modal-in shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-dark-700 rounded-xl flex items-center justify-center text-2xl border border-dark-500">
              {snack.emoji}
            </div>
            <div>
              <h2 className="font-display font-bold text-dark-50 text-lg">{snack.name}</h2>
              <p className="text-orange-400 font-mono font-semibold text-sm">₹{snack.price} each</p>
            </div>
          </div>
          <button
            type="button"
            className="btn-ghost w-8 h-8 flex items-center justify-center rounded-lg"
            onClick={() => dispatch(closeOrderModal())}
          >✕</button>
        </div>

        {/* ✅ noValidate stops browser native validation from blocking RHF */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">

          {/* Student Select */}
          <div>
            <label className="label">Select Student</label>
            {studentsLoading ? (
              <div className="input-field flex items-center gap-2 text-dark-300">
                <div className="w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
                Loading students…
              </div>
            ) : students.length === 0 ? (
              <div className="input-field text-dark-400 text-sm">
                No students found. Please add a student first.
              </div>
            ) : (
              <select
                className="select-field"
                {...register('studentId', { required: 'Please select a student' })}
              >
                <option value="">— Choose a student —</option>
                {students.map(s => (
                  <option key={s._id} value={s._id}>
                    {s.name} ({s.referralCode})
                  </option>
                ))}
              </select>
            )}
            {errors.studentId && <p className="error-text">{errors.studentId.message}</p>}
          </div>

          {/* Quantity */}
          <div>
            <label className="label">Quantity (1–5)</label>
            <div className="flex items-center gap-3">
              {(['1', '2', '3', '4', '5'] as const).map((q) => {
                const selected = quantityStr === q; // ✅ string vs string
                return (
                  <label key={q} className="flex-1 cursor-pointer">
                    <input
                      type="radio"
                      value={q}   // ✅ string value
                      {...register('quantity', { required: true })}
                      className="sr-only"
                    />
                    <div className={`text-center py-2 rounded-lg border transition-all duration-150 font-mono font-semibold text-sm select-none ${
                      selected
                        ? 'bg-orange-500 border-orange-500 text-white'
                        : 'bg-dark-900 border-dark-500 text-dark-200 hover:border-dark-300'
                    }`}>
                      {q}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-dark-700 rounded-xl p-4 border border-dark-500 flex items-center justify-between">
            <div>
              <p className="label mb-0">Total Payable</p>
              <p className="font-mono font-bold text-orange-400 text-2xl">₹{total}</p>
            </div>
            <div className="text-right">
              <p className="text-dark-300 text-xs font-mono">₹{snack.price} × {quantity}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              className="btn-secondary flex-1"
              onClick={() => dispatch(closeOrderModal())}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1 flex items-center justify-center gap-2"
              disabled={placing || students.length === 0}
            >
              {placing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Placing…
                </>
              ) : (
                'Confirm Order'
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}