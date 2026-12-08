-- =====================================================================
-- CIMA v1.4 · Certificado que se actualiza
-- La verificación (y la vista) del certificado calcula las notas en el
-- momento: mejores notas hasta hoy, sobre los temas que la materia pide
-- HOY. Si la materia sumó temas que el estudiante aún no aprueba, el
-- certificado queda "por completar" y la calificación final, pendiente.
-- El código, el nombre y la fecha de emisión no cambian.
--
-- Cómo usarlo: Supabase → SQL Editor → New query → pega TODO este
-- archivo → Run. Se puede ejecutar más de una vez sin dañar nada.
-- =====================================================================

drop function if exists public.verificar_certificado(text);
create or replace function public.verificar_certificado(p_code text)
returns table (code text, nombre text, materia text, subject_id text,
               promedio numeric, promedio_primer numeric, temas int, aprobados int, completo boolean,
               version text, detalle jsonb, issued_at timestamptz, actualizado_al timestamptz,
               temas_emision int)
language plpgsql stable security definer set search_path = public as $$
declare c public.certificates; s public.subjects; v_det jsonb; v_ok int; v_n int; v_avg numeric; v_first numeric;
begin
  select * into c from public.certificates x where x.code = upper(trim(p_code));
  if not found then return; end if;
  select * into s from public.subjects where id = c.subject_id;
  v_det := public.cert_detalle(c.user_id, c.subject_id, coalesce(s.topics, c.temas_req), now());
  v_n := jsonb_array_length(v_det);
  select count(*) filter (where (e->>'mejor')::numeric >= 7), avg((e->>'mejor')::numeric), avg((e->>'primera')::numeric)
    into v_ok, v_avg, v_first from jsonb_array_elements(v_det) e;
  return query select c.code, c.nombre, c.materia, c.subject_id,
    case when v_ok = v_n and v_n > 0 then round(v_avg, 2) end, round(v_first, 2),
    v_n, coalesce(v_ok, 0), (v_ok = v_n and v_n > 0),
    c.version, v_det, c.issued_at, now(), c.temas;
end; $$;
grant execute on function public.verificar_certificado(text) to anon, authenticated;

-- Fin. Debe aparecer "Success. No rows returned" (en español: "Éxito. No se devolvió ninguna fila").
