import { ISuplemen } from "@/types/Suplemen";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Skeleton,
  Spinner,
} from "@heroui/react";
import useSuplemenData from "./useSuplemenData";
import { Controller } from "react-hook-form";
import { useEffect, useState } from "react";
import { HeartPulse } from "lucide-react";

interface PropTypes {
  dataSuplemen?: ISuplemen;
  onUpdate: (data: ISuplemen) => void;
  isPendingUpdate: boolean;
  isSuccessUpdate: boolean;
}

const formatToOneDecimalDisplay = (num: number): string => {
  if (Number.isNaN(num)) return "0.0";
  if (num > 0 && num < 0.1) {
    return num.toFixed(2);
  }
  return num.toFixed(1);
};

const SuplemenData = (props: PropTypes) => {
  const { dataSuplemen, onUpdate, isPendingUpdate, isSuccessUpdate } = props;

  const {
    controlUpdateInfo,
    errorsUpdateInfo,
    handleSubmitUpdateInfo,
    resetUpdateInfo,
    setValueUpdateInfo,
  } = useSuplemenData();

  const [c2Draft, setC2Draft] = useState<string>("");
  const [c4Draft, setC4Draft] = useState<string>("");

  useEffect(() => {
    if (dataSuplemen) {
      const c1 = Number(dataSuplemen.c1_harga ?? 0);
      const c2 = Number(dataSuplemen.c2_ulasan_negatif ?? 0);
      const c3 = Number(dataSuplemen.c3_kandungan_nutrisi ?? 0);
      const c4 = Number(dataSuplemen.c4_efektivitas_manfaat ?? 0);

      setValueUpdateInfo("nama", `${dataSuplemen.nama || ""}`);
      setValueUpdateInfo("c1_harga", c1);
      setValueUpdateInfo("c2_ulasan_negatif", c2);
      setValueUpdateInfo("c3_kandungan_nutrisi", c3);
      setValueUpdateInfo("c4_efektivitas_manfaat", c4);

      setC2Draft(formatToOneDecimalDisplay(c2));
      setC4Draft(formatToOneDecimalDisplay(c4));
    }
  }, [dataSuplemen?.id, setValueUpdateInfo]);

  useEffect(() => {
    if (isSuccessUpdate && dataSuplemen) {
      const c1 = Number(dataSuplemen.c1_harga ?? 0);
      const c2 = Number(dataSuplemen.c2_ulasan_negatif ?? 0);
      const c3 = Number(dataSuplemen.c3_kandungan_nutrisi ?? 0);
      const c4 = Number(dataSuplemen.c4_efektivitas_manfaat ?? 0);

      resetUpdateInfo({
        nama: dataSuplemen.nama || "",
        c1_harga: c1,
        c2_ulasan_negatif: c2,
        c3_kandungan_nutrisi: c3,
        c4_efektivitas_manfaat: c4,
      });

      setC2Draft(formatToOneDecimalDisplay(c2));
      setC4Draft(formatToOneDecimalDisplay(c4));
    }
  }, [isSuccessUpdate, dataSuplemen, resetUpdateInfo]);

  const handleDecimalChange = (
    rawInput: string,
    setDraft: (val: string) => void,
    onFormChange: (val: number) => void
  ) => {
    const cleaned = rawInput.replace(/[^0-9.,]/g, "");
    setDraft(cleaned);

    const normalized = cleaned.replace(",", ".");
    if (normalized === "" || normalized === "." || normalized.endsWith(".")) {
      return;
    }

    const parsed = Number(normalized);
    if (!Number.isNaN(parsed)) {
      onFormChange(parsed);
    }
  };

  const handleDecimalBlur = (
    draft: string,
    setDraft: (val: string) => void,
    onFormChange: (val: number) => void,
    onFormBlur: () => void
  ) => {
    const normalized = draft.replace(",", ".").trim();
    const parsed = Number(normalized);

    if (normalized === "" || normalized === "." || Number.isNaN(parsed)) {
      onFormChange(0);
      setDraft("0.0");
    } else {
      onFormChange(parsed);
      setDraft(formatToOneDecimalDisplay(parsed));
    }
    onFormBlur();
  };

  const handleIntegerBlur = (
    value: unknown,
    onFormChange: (val: number) => void,
    onFormBlur: () => void
  ) => {
    if (
      value === "" ||
      value === null ||
      value === undefined ||
      Number.isNaN(Number(value))
    ) {
      onFormChange(0);
    } else {
      onFormChange(Number(value));
    }
    onFormBlur();
  };

  const inputClassNames = {
    inputWrapper:
      "bg-white border-slate-200 shadow-sm hover:border-red-400 focus-within:!border-red-600 focus-within:!ring-2 focus-within:!ring-red-100 transition-all duration-300 rounded-xl h-12",
    label: "text-slate-700 font-medium pb-1",
  };

  return (
    <Card className="w-full bg-white rounded-3xl shadow-sm border border-slate-100 p-2 sm:p-6 lg:p-8">
      {/* --- CARD HEADER --- */}
      <CardHeader className="flex flex-col items-start gap-2 border-b border-slate-100 pb-6 mb-2">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 shadow-inner border border-red-100/50">
            <HeartPulse className="text-2xl" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Informasi Suplemen
            </h1>
            <p className="text-sm font-medium text-slate-500 mt-1">
              Kelola dan perbarui kriteria suplemen yang digunakan untuk evaluasi SPK.
            </p>
          </div>
        </div>
      </CardHeader>

      {/* --- CARD BODY --- */}
      <CardBody className="pt-4 overflow-visible">
        <form
          className="flex flex-col gap-8"
          onSubmit={handleSubmitUpdateInfo(onUpdate)}
        >
          {/* --- SECTION 1: SUPLEMEN DETAILS --- */}
          <div className="flex flex-col gap-5 bg-slate-50/50 border border-slate-100 rounded-2xl p-5 sm:p-6">
            <h3 className="text-sm font-bold text-red-600 uppercase tracking-wider mb-2">
              Identitas Suplemen
            </h3>
            <Skeleton isLoaded={!!dataSuplemen?.nama} className="rounded-xl">
              <Controller
                name="nama"
                control={controlUpdateInfo}
                render={({ field }) => (
                  <Input
                    {...field}
                    label="Nama Suplemen"
                    variant="bordered"
                    labelPlacement="outside"
                    placeholder="Contoh: Whey Protein Gold"
                    type="text"
                    isInvalid={errorsUpdateInfo.nama !== undefined}
                    errorMessage={errorsUpdateInfo.nama?.message}
                    classNames={inputClassNames}
                  />
                )}
              />
            </Skeleton>
          </div>

          {/* --- SECTION 2: EVALUATION CRITERIA --- */}
          <div className="flex flex-col gap-6 bg-slate-50/50 border border-slate-100 rounded-2xl p-5 sm:p-6">
            <h3 className="text-sm font-bold text-red-600 uppercase tracking-wider mb-1">
              Kriteria Evaluasi TOPSIS
            </h3>

            <div className="flex flex-col sm:flex-row gap-6">
              <Skeleton
                isLoaded={dataSuplemen?.c1_harga !== undefined}
                className="w-full sm:w-1/2 rounded-xl"
              >
                <Controller
                  name="c1_harga"
                  control={controlUpdateInfo}
                  render={({ field }) => (
                    <Input
                      name={field.name}
                      ref={field.ref}
                      value={
                        field.value !== undefined && field.value !== null
                          ? String(field.value)
                          : ""
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        field.onChange(val === "" ? "" : Number(val));
                      }}
                      onBlur={() =>
                        handleIntegerBlur(field.value, field.onChange, field.onBlur)
                      }
                      label="C1 - Harga (Rp) [Cost]"
                      placeholder="Minimal 1"
                      labelPlacement="outside"
                      variant="bordered"
                      type="number"
                      min={1}
                      isInvalid={errorsUpdateInfo.c1_harga !== undefined}
                      errorMessage={errorsUpdateInfo.c1_harga?.message}
                      classNames={inputClassNames}
                    />
                  )}
                />
              </Skeleton>

              <Skeleton
                isLoaded={dataSuplemen?.c2_ulasan_negatif !== undefined}
                className="w-full sm:w-1/2 rounded-xl"
              >
                <Controller
                  name="c2_ulasan_negatif"
                  control={controlUpdateInfo}
                  render={({ field }) => (
                    <Input
                      name={field.name}
                      ref={field.ref}
                      value={c2Draft}
                      onChange={(e) =>
                        handleDecimalChange(e.target.value, setC2Draft, field.onChange)
                      }
                      onBlur={() =>
                        handleDecimalBlur(c2Draft, setC2Draft, field.onChange, field.onBlur)
                      }
                      label="C2 - Ulasan Negatif (Skor 0 - 5.0) [Cost]"
                      placeholder="Contoh: 3.0, 2,5 atau 0.01"
                      labelPlacement="outside"
                      variant="bordered"
                      type="text"
                      inputMode="decimal"
                      isInvalid={errorsUpdateInfo.c2_ulasan_negatif !== undefined}
                      errorMessage={errorsUpdateInfo.c2_ulasan_negatif?.message}
                      classNames={inputClassNames}
                    />
                  )}
                />
              </Skeleton>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mt-2">
              <Skeleton
                isLoaded={dataSuplemen?.c3_kandungan_nutrisi !== undefined}
                className="w-full sm:w-1/2 rounded-xl"
              >
                <Controller
                  name="c3_kandungan_nutrisi"
                  control={controlUpdateInfo}
                  render={({ field }) => (
                    <Input
                      name={field.name}
                      ref={field.ref}
                      value={
                        field.value !== undefined && field.value !== null
                          ? String(field.value)
                          : ""
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        field.onChange(val === "" ? "" : Number(val));
                      }}
                      onBlur={() =>
                        handleIntegerBlur(field.value, field.onChange, field.onBlur)
                      }
                      label="C3 - Kandungan Nutrisi [Benefit]"
                      placeholder="Minimal 20"
                      labelPlacement="outside"
                      variant="bordered"
                      type="number"
                      min={20}
                      isInvalid={errorsUpdateInfo.c3_kandungan_nutrisi !== undefined}
                      errorMessage={errorsUpdateInfo.c3_kandungan_nutrisi?.message}
                      classNames={inputClassNames}
                    />
                  )}
                />
              </Skeleton>

              <Skeleton
                isLoaded={dataSuplemen?.c4_efektivitas_manfaat !== undefined}
                className="w-full sm:w-1/2 rounded-xl"
              >
                <Controller
                  name="c4_efektivitas_manfaat"
                  control={controlUpdateInfo}
                  render={({ field }) => (
                    <Input
                      name={field.name}
                      ref={field.ref}
                      value={c4Draft}
                      onChange={(e) =>
                        handleDecimalChange(e.target.value, setC4Draft, field.onChange)
                      }
                      onBlur={() =>
                        handleDecimalBlur(c4Draft, setC4Draft, field.onChange, field.onBlur)
                      }
                      label="C4 - Efektivitas (Skor 0 - 5.0) [Benefit]"
                      placeholder="Contoh: 3.0 atau 4,5"
                      labelPlacement="outside"
                      variant="bordered"
                      type="text"
                      inputMode="decimal"
                      isInvalid={errorsUpdateInfo.c4_efektivitas_manfaat !== undefined}
                      errorMessage={errorsUpdateInfo.c4_efektivitas_manfaat?.message}
                      classNames={inputClassNames}
                    />
                  )}
                />
              </Skeleton>
            </div>
          </div>

          {/* --- CARD FOOTER / ACTION BUTTON --- */}
          <div className="flex justify-end mt-2">
            <Button
              className="w-full sm:w-auto bg-gradient-to-r from-red-600 to-red-700 text-white font-medium shadow-md shadow-red-600/20 hover:shadow-lg hover:shadow-red-600/30 hover:-translate-y-0.5 hover:from-red-700 hover:to-red-800 transition-all duration-300 rounded-xl px-10 h-12 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              type="submit"
              disabled={isPendingUpdate || !dataSuplemen?.id}
            >
              {isPendingUpdate ? (
                <div className="flex items-center gap-2">
                  <Spinner size="sm" color="white" />
                  <span>Menyimpan Perubahan...</span>
                </div>
              ) : (
                "Simpan Perubahan"
              )}
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
};

export default SuplemenData;