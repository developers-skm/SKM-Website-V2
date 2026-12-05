import { Field } from '../../../components/common/FormField';
import SelectMenu from '../components/SelectMenu';
import DatePicker from '../components/DatePicker';
import { controlClass } from '../components/fieldStyles';
import { getProductById } from '../../../data/products';
import exportMarkets from '../../../data/exportMarkets';

// Step 2 - Commercial details (brief §2, Step 2): Estimated volume,
// Packaging, Destination country, Required period or delivery date.
//
// Volume ranges and packaging options are real (packagingOptions per
// product from data/products.js). Destination country reuses the real
// 28-market export list (data/exportMarkets.js), same source as the
// homepage GlobalMarkets map. "Required period or delivery date" is a
// plain calendar date picker - no fabricated lead-time estimate is shown,
// since no real lead-time data exists anywhere in the repo; the field
// only captures what the visitor tells us.
//
// Exact Required Quantity + Unit is a separate pair of fields alongside
// the approximate range above - required only for a price-quotation (RFQ)
// enquiry, per the export-enquiry brief.
const QUANTITY_RANGES = [
  'Sample / Trial Quantity (< 25kg)',
  '1 Container (< 5 MT)',
  '1–5 Containers (5–25 MT)',
  '5+ Containers (25 MT+)',
  'Not sure yet - advise me',
];

const QUANTITY_UNITS = ['kg', 'MT', 'Other'];

const toOptions = (values) => values.map((value) => ({ value, label: value }));

const COUNTRY_OPTIONS = [
  { value: 'India', label: 'India', flagCode: 'in' },
  ...exportMarkets
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((market) => ({ value: market.name, label: market.name, flagCode: market.code })),
  { value: 'Other', label: 'Other / Not Listed' },
];

// Exact quantity + unit is only required for a firm price quotation (RFQ) —
// a recommendation/sample/general enquiry can stay with the approximate
// range above, matching the step's own "approximate figures are fine" copy.
const EXACT_QUANTITY_REQUIRED_INTENTS = new Set(['price-quotation']);

export default function StepCommercialDetails({ formData, setFormData, errors, enquiryIntent }) {
  const product = getProductById(formData.productId);
  // A product with no listed pack sizes (e.g. EggPro LIFE) still needs a choice.
  const listedSizes = product ? product.packagingOptions : ['20kg', '25kg', 'Custom'];
  const packagingOptions = listedSizes?.length ? listedSizes : ['Custom'];
  const exactQuantityRequired = EXACT_QUANTITY_REQUIRED_INTENTS.has(enquiryIntent);

  const setValue = (field) => (value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  const handleChange = (field) => (e) => setValue(field)(e.target.value);

  const handleUnitChange = (unit) => {
    setFormData((prev) => ({ ...prev, quantityUnit: unit, quantityUnitOther: unit === 'Other' ? prev.quantityUnitOther : '' }));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h2 className="font-heading font-bold text-[22px] sm:text-[26px] text-heading m-0 tracking-tight">
          Commercial Details
        </h2>
        <p className="font-body text-[13.5px] text-surface-500 m-0">
          Approximate figures are fine - our team will confirm exact quantities and dates with you.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Field label="Estimated Volume">
          <SelectMenu
            ariaLabel="Estimated Volume"
            placeholder="Select a range"
            value={formData.quantity}
            onChange={setValue('quantity')}
            options={toOptions(QUANTITY_RANGES)}
          />
        </Field>

        <Field label="Preferred Packaging">
          <SelectMenu
            ariaLabel="Preferred Packaging"
            placeholder="Select packaging"
            value={formData.packaging}
            onChange={setValue('packaging')}
            options={toOptions(packagingOptions)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_180px] gap-4 items-start">
        <Field
          label="Required Quantity"
          required={exactQuantityRequired}
          error={errors?.quantityValue}
        >
          <input
            type="number"
            inputMode="decimal"
            min="0"
            onWheel={(e) => e.currentTarget.blur()}
            step="any"
            value={formData.quantityValue}
            onChange={handleChange('quantityValue')}
            className={`${controlClass(errors?.quantityValue)} [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
            placeholder="e.g. 5000"
          />
        </Field>
        <Field label="Unit">
          <SelectMenu
            ariaLabel="Unit"
            placeholder="Unit"
            value={formData.quantityUnit}
            onChange={handleUnitChange}
            options={toOptions(QUANTITY_UNITS)}
          />
        </Field>
      </div>

      {formData.quantityUnit === 'Other' && (
        <Field label="Specify Unit" error={errors?.quantityUnitOther}>
          <input
            type="text"
            value={formData.quantityUnitOther}
            onChange={handleChange('quantityUnitOther')}
            className={controlClass(errors?.quantityUnitOther)}
            placeholder="e.g. pallets, drums"
            maxLength={30}
          />
        </Field>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Field label="Destination Country" required error={errors?.country}>
          <SelectMenu
            ariaLabel="Destination Country"
            placeholder="Select your country"
            searchable
            clearable={false}
            error={errors?.country}
            value={formData.country}
            onChange={setValue('country')}
            options={COUNTRY_OPTIONS}
          />
        </Field>

        <Field label="Required Period or Delivery Date">
          <DatePicker
            ariaLabel="Required Period or Delivery Date"
            placeholder="Select a date"
            value={formData.deliveryDate}
            onChange={setValue('deliveryDate')}
          />
        </Field>
      </div>
    </div>
  );
}
