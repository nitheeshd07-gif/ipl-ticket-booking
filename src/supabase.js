import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://putosskxoammimqcsigu.supabase.co";
const supabaseKey = "sb_publishable_FUYBTw_YdBjIgkFF_-u9tA_vbdwRL_n";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);