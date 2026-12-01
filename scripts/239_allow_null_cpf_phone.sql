-- Permite perfis sem CPF e sem telefone.
--
-- Motivo 1: login com Google. O provedor devolve nome e e-mail, nunca CPF.
-- Motivo 2: o CPF e o telefone saíram do cadastro e passaram a ser pedidos no
-- checkout, que é quando realmente fazem falta (certificado e nota).
--
-- Havia uma armadilha aqui: profiles.cpf é UNIQUE e o trigger handle_new_user
-- gravava string vazia quando o CPF não vinha. Já existe 1 perfil com cpf = ''
-- e 3 com phone = '', então o PRÓXIMO usuário criado sem CPF violaria a
-- restrição de unicidade. Com NULL isso não acontece: o Postgres permite
-- quantos NULLs quiser numa coluna UNIQUE.

-- 1) Relaxa a obrigatoriedade.
alter table public.profiles alter column cpf drop not null;
alter table public.profiles alter column phone drop not null;

-- 2) Normaliza o que já está gravado como string vazia.
update public.profiles set cpf = null where cpf = '';
update public.profiles set phone = null where phone = '';

-- 3) Trigger passa a gravar NULL em vez de ''.
--    NULLIF devolve NULL quando os dois lados são iguais, então tanto o campo
--    ausente quanto o vazio viram NULL.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $function$
begin
  insert into public.profiles (id, name, email, cpf, phone)
  values (
    new.id,
    -- O Google manda o nome em full_name; o cadastro por e-mail manda em name.
    coalesce(
      nullif(new.raw_user_meta_data->>'name', ''),
      nullif(new.raw_user_meta_data->>'full_name', ''),
      ''
    ),
    new.email,
    nullif(new.raw_user_meta_data->>'cpf', ''),
    nullif(new.raw_user_meta_data->>'phone', '')
  );
  return new;
end;
$function$;
