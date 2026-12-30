import { Button, Form, Input, Select } from "antd";
import useCreateAppeal from "../hooks/useCreateAppeal";

const { TextArea } = Input;

const categoryOptions = [
  { value: "Дороги", label: "Дороги" },
  { value: "Освещение", label: "Освещение" },
  { value: "Мусор", label: "Мусор" },
  { value: "Благоустройство", label: "Благоустройство" },
  { value: "Общественный транспорт", label: "Общественный транспорт" },
  { value: "Другое", label: "Другое" },
];

export default function CreateAppealForm() {
  const [form] = Form.useForm();
  const { createAppeal, loading } = useCreateAppeal();

  const handleFinish = async (values) => {
    try {
      await createAppeal(values);
      form.resetFields();
    } catch (e) {
      console.error("Ошибка создания обращения:", e);
    }
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish}>
      <Form.Item
        label="Категория"
        name="category"
        rules={[{ required: true, message: "Выберите категорию" }]}
      >
        <Select
          placeholder="Выберите категорию"
          options={categoryOptions}
          size="large"
        />
      </Form.Item>

      <Form.Item
        label="Адрес"
        name="address"
        rules={[{ required: true, message: "Введите адрес" }]}
      >
        <Input placeholder="Введите адрес" size="large" />
      </Form.Item>

      <Form.Item
        label="Описание"
        name="description"
        rules={[{ required: true, message: "Введите описание" }]}
      >
        <TextArea rows={4} placeholder="Введите описание" />
      </Form.Item>

      <Form.Item style={{ marginBottom: 0 }}>
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          block
          size="large"
        >
          Создать обращение
        </Button>
      </Form.Item>
    </Form>
  );
}
