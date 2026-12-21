Set WshShell = CreateObject("WScript.Shell")
Set http = CreateObject("MSXML2.ServerXMLHTTP.6.0")
Do
  On Error Resume Next
  http.Open "GET", "http://127.0.0", False
  http.SetTimeouts 1000, 1000, 1000, 1000
  http.Send
  If Err.Number <> 0 Or http.Status <> 200 Then
    WshShell.CurrentDirectory = "G:\?????? ???\AI_LIFE_OS_KIT"
    WshShell.Run "node ENGINE/server.js", 0, False
    WScript.Sleep 3000
  End If
  Err.Clear
  On Error GoTo 0
  WScript.Sleep 3000
Loop
