import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const zeroFallbackNumberSchema = yup
  .number()
  .transform((value, originalValue) => {
    if (
      originalValue === "" ||
      originalValue === null ||
      originalValue === undefined
    ) {
      return 0;
    }
    const parsed = Number(originalValue);
    return Number.isNaN(parsed) ? 0 : parsed;
  });

const decimalNumberSchema = yup
  .number()
  .transform((value, originalValue) => {
    if (
      originalValue === "" ||
      originalValue === null ||
      originalValue === undefined
    ) {
      return NaN;
    }
    if (typeof originalValue === "string") {
      const normalized = originalValue.trim().replace(",", ".");
      if (normalized === "" || normalized === ".") return NaN;
      return Number(normalized);
    }
    return value;
  });

const schemaUpdateInfo = yup.object().shape({
  nama: yup.string().required("Nama suplemen wajib diisi"),
  c1_harga: zeroFallbackNumberSchema
    .typeError("Harga harus berupa angka")
    .min(1, "Harga minimal 1 dan tidak boleh 0")
    .required("Harga wajib diisi"),
  c2_ulasan_negatif: decimalNumberSchema
    .typeError("Ulasan negatif harus berupa angka")
    .min(0, "Minimal nilai adalah 0")
    .max(5, "Maksimal nilai adalah 5.0")
    .required("Ulasan negatif wajib diisi"),
  c3_kandungan_nutrisi: zeroFallbackNumberSchema
    .typeError("Kandungan nutrisi harus berupa angka")
    .min(20, "Kandungan nutrisi minimal 20")
    .required("Kandungan nutrisi wajib diisi"),
  c4_efektivitas_manfaat: decimalNumberSchema
    .typeError("Efektivitas manfaat harus berupa angka")
    .min(0, "Minimal nilai adalah 0")
    .max(5, "Maksimal nilai adalah 5.0")
    .required("Efektivitas manfaat wajib diisi"),
});

const useSuplemenData = () => {
  const {
    control: controlUpdateInfo,
    handleSubmit: handleSubmitUpdateInfo,
    formState: { errors: errorsUpdateInfo },
    reset: resetUpdateInfo,
    setValue: setValueUpdateInfo,
  } = useForm({
    resolver: yupResolver(schemaUpdateInfo),
    defaultValues: {
      nama: "",
      c1_harga: 0,
      c2_ulasan_negatif: 0,
      c3_kandungan_nutrisi: 0,
      c4_efektivitas_manfaat: 0,
    },
  });

  return {
    controlUpdateInfo,
    errorsUpdateInfo,
    handleSubmitUpdateInfo,
    resetUpdateInfo,
    setValueUpdateInfo,
  };
};

export default useSuplemenData;