# encoding: utf-8
require 'webrick'
dir = File.expand_path(File.dirname(__FILE__))
WEBrick::HTTPServer.new(Port: 8090, DocumentRoot: dir).start
