-- Tabla de Perfiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  PRIMARY KEY (id)
);

-- Tabla de Categorías
CREATE TABLE categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Insertar categorías iniciales
INSERT INTO categories (name) VALUES 
('servicios'), 
('supermercado'), 
('gastos médicos'), 
('internet'), 
('cuota gim'), 
('salidas'), 
('combustible');

-- Tabla de Transacciones
CREATE TABLE transactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  description TEXT,
  category_id UUID REFERENCES categories(id),
  type TEXT CHECK (type IN ('ingreso', 'gasto')),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  dolar_rate DECIMAL(12,2)
);

-- Tabla de Distribución de Ingresos
CREATE TABLE distributions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  transaction_id UUID REFERENCES transactions(id) ON DELETE CASCADE,
  couple_percentage DECIMAL(5,2),
  person_x_percentage DECIMAL(5,2),
  person_y_percentage DECIMAL(5,2),
  couple_amount DECIMAL(12,2),
  person_x_amount DECIMAL(12,2),
  person_y_amount DECIMAL(12,2)
);

-- Políticas de Seguridad (RLS)
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Usuarios pueden ver sus propias transacciones" ON transactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Usuarios pueden insertar sus propias transacciones" ON transactions FOR INSERT WITH CHECK (auth.uid() = user_id);
